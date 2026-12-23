import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parsePage, mergeProducts, isFavorites } from '../src/services/catalog/product.service.ts';
import { demoProducts, getDemoPage } from '../src/services/catalog/demo-catalog.service.ts';
import { fetchProducts } from '../src/api/catalog/products.api.ts';

test('rejects an invalid API response instead of crashing the list', () => {
  assert.throws(() => parsePage({ products: [{ id: 1 }], total: 1 }));
  assert.throws(() => parsePage({ products: [], total: -1 }));
});
test('validates persisted favorites', () => {
  assert.equal(isFavorites(demoProducts), true);
  assert.equal(isFavorites([{ ...demoProducts[0], price: 'wrong' }]), false);
});
test('merges overlapping pages without duplicate rows', () => {
  const items = mergeProducts(demoProducts.slice(0, 3), demoProducts.slice(2, 5));
  assert.equal(items.length, 5);
  assert.deepEqual(
    items.map((p) => p.id),
    [-1, -2, -3, -4, -5],
  );
});
test('demo supports pagination and search', () => {
  assert.equal(getDemoPage('', 12).products.length, 4);
  assert.equal(getDemoPage('MOCHILA', 0).total, 1);
  assert.equal(getDemoPage('not-found', 0).total, 0);
});
test('API encodes search and passes the cancellation signal', async () => {
  const controller = new AbortController();
  const fakeFetch: typeof fetch = async (url, options) => {
    assert.match(String(url), /q=phone%26case/);
    assert.match(String(url), /skip=12/);
    assert.equal(options?.signal, controller.signal);
    return new Response(JSON.stringify({ products: demoProducts, total: 16 }));
  };
  assert.equal((await fetchProducts('phone&case', 12, controller.signal, fakeFetch)).total, 16);
});
test('non-200 responses surface as errors', async () => {
  const fakeFetch: typeof fetch = async () => new Response('', { status: 503 });
  await assert.rejects(fetchProducts('', 0, new AbortController().signal, fakeFetch), /503/);
});

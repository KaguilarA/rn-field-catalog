import { ActivityIndicator, FlatList, RefreshControl, Text, View } from 'react-native';
import { ProductCard } from '../../components/catalog/ProductCard.tsx';
import { Button } from '../../components/ui/Button.tsx';
import { styles } from '../../styles/common.styles.ts';
import { useCatalogScreen } from '../../hooks/catalog/use-catalog-screen.ts';
import CatalogHeader from '../../components/catalog/CatalogHeader.tsx';
import { lazy } from 'react';
import { LazySection } from '../../components/LazySection.tsx';

const ProductDetails = lazy(() => import('../../components/catalog/ProductDetails'));

/**
 * Compose the catalog screen while feature hooks own state and side effects.
 */
export default function CatalogScreen() {
  const vm = useCatalogScreen();
  const { savedOnly, selected, catalog, open, visible } = vm;
  return (
    <>
      <FlatList
        data={visible}
        keyExtractor={(p) => String(p.id)}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        initialNumToRender={8}
        renderItem={({ item }) => <ProductCard product={item} open={open} />}
        ItemSeparatorComponent={() => <View style={styles.divider} />}
        refreshControl={
          savedOnly ? undefined : (
            <RefreshControl
              refreshing={catalog.phase === 'refreshing'}
              onRefresh={() => void catalog.refresh()}
            />
          )
        }
        onEndReached={() => {
          if (!savedOnly && !catalog.error) void catalog.more();
        }}
        onEndReachedThreshold={0.35}
        ListHeaderComponent={<CatalogHeader vm={vm} />}
        ListEmptyComponent={
          catalog.phase === 'loading' && !savedOnly ? (
            <ActivityIndicator accessibilityLabel="Cargando productos" />
          ) : (
            <View style={styles.card}>
              <Text style={styles.heading}>Un espacio por descubrir</Text>
              <Text style={styles.muted}>
                {savedOnly
                  ? 'Guarda productos desde su detalle para verlos aquí.'
                  : 'Prueba otra búsqueda o utiliza la demo local.'}
              </Text>
            </View>
          )
        }
        ListFooterComponent={
          <View style={{ marginTop: 20, gap: 14 }}>
            {catalog.phase === 'more' && (
              <ActivityIndicator accessibilityLabel="Cargando más productos" />
            )}
            {!savedOnly && !catalog.error && catalog.items.length > 0 && catalog.hasMore && (
              <Button onPress={() => void catalog.more()} disabled={catalog.phase !== 'idle'}>
                Cargar más
              </Button>
            )}
            <Text style={styles.muted}>Selección de ejemplo. Los precios se muestran en USD.</Text>
          </View>
        }
      />
      {selected && (
        <LazySection>
          <ProductDetails vm={vm} />
        </LazySection>
      )}
    </>
  );
}

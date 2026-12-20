import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Text,
  View,
} from "react-native";
import { ProductCard } from "../components/ProductCard";
import { isFavorites, type Product } from "../domain/product";
import { useCatalog } from "../hooks/useCatalog";
import { usePersistentState } from "../hooks/usePersistentState";
import { Button, Field, Header, Notice, Sheet, styles } from "../ui/components";

const initialFavorites: Product[] = [];

export function MainScreen() {
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [demo, setDemo] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const favorites = usePersistentState(
    "field.favorites.v1",
    initialFavorites,
    isFavorites,
  );
  const catalog = useCatalog(query, demo);
  useEffect(() => {
    const timer = setTimeout(() => setQuery(search.trim()), 350);
    return () => clearTimeout(timer);
  }, [search]);
  const open = useCallback((product: Product) => setSelected(product), []);
  const saved = selected
    ? favorites.value.some((p) => p.id === selected.id)
    : false;
  const visible = savedOnly
    ? favorites.value.filter((p) =>
        p.title.toLowerCase().includes(query.toLowerCase()),
      )
    : catalog.items;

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
              refreshing={catalog.phase === "refreshing"}
              onRefresh={() => void catalog.refresh()}
            />
          )
        }
        onEndReached={() => {
          if (!savedOnly && !catalog.error) void catalog.more();
        }}
        onEndReachedThreshold={0.35}
        ListHeaderComponent={
          <View style={{ gap: 18, marginBottom: 18 }}>
            <Header
              brand="FIELD / DISCOVER"
              title={"Tu próxima\nidea empieza aquí."}
              subtitle="Explora, encuentra y guarda objetos que te inspiran."
            />
            <Field
              label="Buscar productos"
              placeholder={demo ? "Ej. mochila" : "Ej. laptop, phone"}
              value={search}
              onChangeText={setSearch}
              returnKeyType="search"
            />
            <View style={styles.row}>
              <Button selected={!savedOnly} onPress={() => setSavedOnly(false)}>
                Explorar
              </Button>
              <Button selected={savedOnly} onPress={() => setSavedOnly(true)}>
                Guardados · {favorites.value.length}
              </Button>
            </View>
            <View style={styles.row}>
              <Text style={[styles.muted, { flex: 1 }]}>
                {demo
                  ? "Modo demo local · sin conexión"
                  : "Catálogo en línea · DummyJSON"}
              </Text>
              <Button
                onPress={() => {
                  setDemo(!demo);
                  setSearch("");
                }}
              >
                Usar {demo ? "API" : "demo"}
              </Button>
            </View>
            <Notice message={favorites.error} />
            {favorites.status === "error" && (
              <Button onPress={favorites.reset}>Restablecer favoritos</Button>
            )}
            {!savedOnly && (
              <>
                <Notice message={catalog.error} />
                {!!catalog.error && (
                  <Button onPress={() => void catalog.refresh()}>
                    Reintentar
                  </Button>
                )}
                <Text style={styles.label}>{catalog.total} RESULTADOS</Text>
              </>
            )}
          </View>
        }
        ListEmptyComponent={
          catalog.phase === "loading" && !savedOnly ? (
            <ActivityIndicator accessibilityLabel="Cargando productos" />
          ) : (
            <View style={styles.card}>
              <Text style={styles.heading}>Un espacio por descubrir</Text>
              <Text style={styles.muted}>
                {savedOnly
                  ? "Guarda productos desde su detalle para verlos aquí."
                  : "Prueba otra búsqueda o utiliza la demo local."}
              </Text>
            </View>
          )
        }
        ListFooterComponent={
          <View style={{ marginTop: 20, gap: 14 }}>
            {catalog.phase === "more" && (
              <ActivityIndicator accessibilityLabel="Cargando más productos" />
            )}
            {!savedOnly &&
              !catalog.error &&
              catalog.items.length > 0 &&
              catalog.hasMore && (
                <Button
                  onPress={() => void catalog.more()}
                  disabled={catalog.phase !== "idle"}
                >
                  Cargar más
                </Button>
              )}
            <Text style={styles.muted}>
              Selección de ejemplo. Los precios se muestran en USD.
            </Text>
          </View>
        }
      />
      <Sheet
        visible={selected !== null}
        close={() => setSelected(null)}
        title="En detalle"
      >
        {selected && (
          <>
            <Text style={styles.label}>{selected.category.toUpperCase()}</Text>
            <Text style={styles.title}>{selected.title}</Text>
            <Text style={styles.metric}>${selected.price.toFixed(2)}</Text>
            <Text style={styles.body}>{selected.description}</Text>
            <Text style={styles.muted}>
              ★ {selected.rating.toFixed(1)} · Precio en USD · Demo de catálogo
            </Text>
            <Button
              selected={saved}
              disabled={favorites.status !== "ready"}
              onPress={() =>
                favorites.update((current) =>
                  saved
                    ? current.filter((p) => p.id !== selected.id)
                    : [...current, selected],
                )
              }
            >
              {saved ? "Quitar de guardados" : "Guardar producto"}
            </Button>
          </>
        )}
      </Sheet>
    </>
  );
}

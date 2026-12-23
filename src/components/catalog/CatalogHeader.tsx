import { Text, View } from 'react-native';
import { Button } from '../ui/Button.tsx';
import { Field } from '../ui/Field.tsx';
import { Header } from '../ui/Header.tsx';
import { Notice } from '../ui/Notice.tsx';
import { styles } from '../../styles/common.styles.ts';
import type { CatalogPartProps } from '../../contracts/catalog/catalog-part-props.ts';

/**
 * Render the catalog header and controls using the owning feature contract.
 */
export default function CatalogHeader({ vm }: CatalogPartProps) {
  const { search, setSearch, demo, setDemo, savedOnly, setSavedOnly, favorites, catalog } = vm;
  return (
    <View style={{ gap: 18, marginBottom: 18 }}>
      <Header
        brand="FIELD / DISCOVER"
        title={'Tu próxima\nidea empieza aquí.'}
        subtitle="Explora, encuentra y guarda objetos que te inspiran."
      />
      <Field
        label="Buscar productos"
        placeholder={demo ? 'Ej. mochila' : 'Ej. laptop, phone'}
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
          {demo ? 'Modo demo local · sin conexión' : 'Catálogo en línea · DummyJSON'}
        </Text>
        <Button
          onPress={() => {
            setDemo(!demo);
            setSearch('');
          }}
        >
          Usar {demo ? 'API' : 'demo'}
        </Button>
      </View>
      <Notice message={favorites.error} />
      {favorites.status === 'error' && (
        <Button onPress={favorites.reset}>Restablecer favoritos</Button>
      )}
      {!savedOnly && (
        <>
          <Notice message={catalog.error} />
          {!!catalog.error && <Button onPress={() => void catalog.refresh()}>Reintentar</Button>}
          <Text style={styles.label}>{catalog.total} RESULTADOS</Text>
        </>
      )}
    </View>
  );
}

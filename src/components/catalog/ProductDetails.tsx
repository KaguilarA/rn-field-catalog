import { Text } from 'react-native';
import { Button } from '../ui/Button.tsx';
import { Sheet } from '../ui/Sheet.tsx';
import { styles } from '../../styles/common.styles.ts';
import type { CatalogPartProps } from '../../contracts/catalog/catalog-part-props.ts';

/**
 * Render the catalog dialog using the owning feature contract.
 */
export default function ProductDetails({ vm }: CatalogPartProps) {
  const { selected, setSelected, favorites, saved, toggleFavorite } = vm;
  return (
    <Sheet visible={selected !== null} close={() => setSelected(null)} title="En detalle">
      {selected && (
        <>
          <Text style={styles.label}>{selected.category.toUpperCase()}</Text>
          <Text style={styles.title}>{selected.title}</Text>
          <Text style={styles.metric}>${selected.price.toFixed(2)}</Text>
          <Text style={styles.body}>{selected.description}</Text>
          <Text style={styles.muted}>
            ★ {selected.rating.toFixed(1)} · Precio en USD · Demo de catálogo
          </Text>
          <Button selected={saved} disabled={favorites.status !== 'ready'} onPress={toggleFavorite}>
            {saved ? 'Quitar de guardados' : 'Guardar producto'}
          </Button>
        </>
      )}
    </Sheet>
  );
}

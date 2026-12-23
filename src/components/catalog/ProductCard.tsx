import type { ProductCardProps } from '../../contracts/catalog/product-card-props.ts';
import { memo, useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { styles } from '../../styles/common.styles.ts';
import { colors } from '../../config/theme.ts';

/**
 * Render one catalog product and forward selection to the owning feature.
 */
export const ProductCard = memo(function ProductCard({ product, open }: ProductCardProps) {
  const [imageError, setImageError] = useState(false);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Ver ${product.title}`}
      onPress={() => open(product)}
      style={({ pressed }) => [styles.card, { flexDirection: 'row', opacity: pressed ? 0.7 : 1 }]}
    >
      {product.thumbnail && !imageError ? (
        <Image
          source={{ uri: product.thumbnail }}
          onError={() => setImageError(true)}
          style={{
            width: 88,
            height: 100,
            borderRadius: 16,
            backgroundColor: colors.soft,
          }}
          resizeMode="contain"
          accessibilityLabel={product.title}
        />
      ) : (
        <View
          style={{
            width: 88,
            height: 100,
            borderRadius: 16,
            backgroundColor: colors.soft,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={{ fontSize: 36, color: colors.accent }}>◇</Text>
        </View>
      )}
      <View style={{ flex: 1, gap: 8 }}>
        <Text style={styles.label}>{product.category.toUpperCase()}</Text>
        <Text style={styles.heading} numberOfLines={2}>
          {product.title}
        </Text>
        <Text style={styles.body}>
          ${product.price.toFixed(2)} USD{' '}
          <Text style={styles.muted}> · ★ {product.rating.toFixed(1)}</Text>
        </Text>
      </View>
    </Pressable>
  );
});

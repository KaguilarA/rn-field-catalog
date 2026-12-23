import type { HeaderProps } from '../../contracts/ui/header-props.ts';
import { Text, View } from 'react-native';
import { styles } from '../../styles/common.styles.ts';

/**
 * Present the feature identity, heading and supporting text.
 */
export function Header({ brand, title, subtitle }: HeaderProps) {
  return (
    <View style={{ gap: 14, marginBottom: 4 }}>
      <Text style={styles.brand}>● {brand}</Text>
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      <Text style={styles.muted}>{subtitle}</Text>
    </View>
  );
}

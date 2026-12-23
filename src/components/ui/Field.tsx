import type { FieldProps } from '../../contracts/ui/field-props.ts';
import { Text, TextInput, View } from 'react-native';
import { colors } from '../../config/theme.ts';
import { styles } from '../../styles/common.styles.ts';

/**
 * Render a labeled native text input using the shared theme.
 */
export function Field({ label, ...props }: FieldProps) {
  return (
    <View style={{ gap: 8 }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={colors.muted}
        {...props}
        style={[styles.input, props.style]}
      />
    </View>
  );
}

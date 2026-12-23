import type { ButtonProps } from '../../contracts/ui/button-props.ts';
import { Pressable, Text } from 'react-native';
import { colors } from '../../config/theme.ts';
import { styles } from '../../styles/common.styles.ts';

/**
 * Render the shared accessible native action control.
 */
export function Button({
  children,
  onPress,
  selected = false,
  disabled = false,
  label,
}: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        selected && { backgroundColor: colors.accent },
        { opacity: disabled ? 0.4 : pressed ? 0.65 : 1 },
      ]}
    >
      <Text style={[styles.buttonText, selected && { color: '#fff' }]}>{children}</Text>
    </Pressable>
  );
}

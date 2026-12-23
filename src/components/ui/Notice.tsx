import type { NoticeProps } from '../../contracts/ui/notice-props.ts';
import { Text } from 'react-native';
import { styles } from '../../styles/common.styles.ts';

/**
 * Announce the current feature error through accessible feedback.
 */
export function Notice({ message }: NoticeProps) {
  return message ? (
    <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.error}>
      {message}
    </Text>
  ) : null;
}

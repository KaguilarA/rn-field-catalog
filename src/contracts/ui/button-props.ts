import type { PropsWithChildren } from 'react';

/**
 * Inputs consumed by the shared native button control.
 */
export type ButtonProps = PropsWithChildren<{
  onPress: () => void;
  selected?: boolean;
  disabled?: boolean;
  label?: string;
}>;

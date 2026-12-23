import type { TextInputProps } from 'react-native';

/**
 * Inputs consumed by the shared native field control.
 */
export type FieldProps = TextInputProps & { label: string };

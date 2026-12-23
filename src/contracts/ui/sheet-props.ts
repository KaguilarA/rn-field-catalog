import type { PropsWithChildren } from 'react';

/**
 * Inputs consumed by the shared native sheet control.
 */
export type SheetProps = PropsWithChildren<{
  visible: boolean;
  close: () => void; /**
   * User-visible title or user-entered description.
   */
  title: string;
}>;

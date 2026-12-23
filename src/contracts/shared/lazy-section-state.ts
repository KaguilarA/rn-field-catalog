/**
 * Recoverable rendering state for one deferred feature boundary.
 */
export interface LazySectionState {
  /**
   * Whether loading or rendering the deferred feature has failed.
   */
  failed: boolean;
}

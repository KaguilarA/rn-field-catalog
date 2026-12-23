import { Component, Suspense } from 'react';
import type { PropsWithChildren, ReactNode } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import type { LazySectionState } from '../contracts/shared/lazy-section-state.ts';

/**
 * Keep a module/render failure inside the deferred section that owns it.
 */
class SectionBoundary extends Component<PropsWithChildren, LazySectionState> {
  /**
   * The fallback stays mounted after React catches an import/render error.
   */
  state: LazySectionState = { failed: false };
  /**
   * Replace the failed feature without exposing internal exception details.
   */
  static getDerivedStateFromError(): LazySectionState {
    return { failed: true };
  }
  /**
   * Render the feature or instructions for restarting a failed lazy import.
   */
  render(): ReactNode {
    return this.state.failed ? (
      <Text accessibilityRole="alert">
        No se pudo abrir esta sección. Cierra y vuelve a abrir la aplicación.
      </Text>
    ) : (
      this.props.children
    );
  }
}

/**
 * Show accessible feedback while a feature module is evaluated on first render.
 */
export function LazySection({ children }: PropsWithChildren) {
  return (
    <SectionBoundary>
      <Suspense
        fallback={
          <View style={{ padding: 24 }}>
            <ActivityIndicator accessibilityLabel="Cargando sección" />
            <Text>Cargando sección…</Text>
          </View>
        }
      >
        {children}
      </Suspense>
    </SectionBoundary>
  );
}

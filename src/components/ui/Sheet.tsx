import { Button } from './Button.tsx';
import type { SheetProps } from '../../contracts/ui/sheet-props.ts';
import { KeyboardAvoidingView, Modal, Platform, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../../styles/common.styles.ts';

/**
 * Present feature content in the native modal and keyboard-aware frame.
 */
export function Sheet({ visible, close, title, children }: SheetProps) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      onRequestClose={close}
      presentationStyle="pageSheet"
    >
      <SafeAreaView style={styles.screen}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
            <View accessibilityViewIsModal style={{ gap: 18 }}>
              <View style={styles.row}>
                <Text accessibilityRole="header" style={[styles.heading, { flex: 1 }]}>
                  {title}
                </Text>
                <Button onPress={close}>Cerrar</Button>
              </View>
              {children}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}

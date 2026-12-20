import type { PropsWithChildren } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "./theme";

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: {
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    padding: 22,
    gap: 18,
    paddingBottom: 48,
  },
  brand: {
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 3,
    color: colors.accent,
    marginTop: 12,
  },
  title: {
    fontSize: 40,
    lineHeight: 44,
    letterSpacing: -1.5,
    fontWeight: "800",
    color: colors.ink,
  },
  heading: { fontSize: 21, fontWeight: "700", color: colors.ink },
  body: { fontSize: 15, lineHeight: 23, color: colors.ink },
  muted: { fontSize: 13, lineHeight: 21, color: colors.muted },
  card: {
    padding: 20,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: "#fff",
    gap: 14,
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 10,
  },
  metric: {
    fontSize: 36,
    fontWeight: "800",
    color: colors.ink,
    letterSpacing: -1,
  },
  label: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.muted,
    letterSpacing: 0.5,
  },
  input: {
    minHeight: 50,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 14,
    padding: 14,
    fontSize: 16,
    color: colors.ink,
    backgroundColor: "#fff",
  },
  button: {
    minHeight: 46,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: colors.soft,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: { fontSize: 14, fontWeight: "700", color: colors.accent },
  error: { color: "#a52222", fontSize: 14, lineHeight: 22 },
  bar: {
    height: 8,
    backgroundColor: colors.soft,
    borderRadius: 5,
    overflow: "hidden",
  },
  fill: { height: 8, backgroundColor: colors.accent, borderRadius: 5 },
  divider: { height: 14 },
});

export function Button({
  children,
  onPress,
  selected = false,
  disabled = false,
  label,
}: PropsWithChildren<{
  onPress: () => void;
  selected?: boolean;
  disabled?: boolean;
  label?: string;
}>) {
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
      <Text style={[styles.buttonText, selected && { color: "#fff" }]}>
        {children}
      </Text>
    </Pressable>
  );
}

export function Field({ label, ...props }: TextInputProps & { label: string }) {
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

export function Header({
  brand,
  title,
  subtitle,
}: {
  brand: string;
  title: string;
  subtitle: string;
}) {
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

export function Sheet({
  visible,
  close,
  title,
  children,
}: PropsWithChildren<{ visible: boolean; close: () => void; title: string }>) {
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
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.content}
          >
            <View accessibilityViewIsModal style={{ gap: 18 }}>
              <View style={styles.row}>
                <Text
                  accessibilityRole="header"
                  style={[styles.heading, { flex: 1 }]}
                >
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

export function Notice({ message }: { message: string }) {
  return message ? (
    <Text
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={styles.error}
    >
      {message}
    </Text>
  ) : null;
}

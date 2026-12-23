import { StyleSheet } from 'react-native';
import { colors } from '../config/theme.ts';

/**
 * Shared native layout and typography for this standalone demo.
 */
export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    padding: 22,
    gap: 18,
    paddingBottom: 48,
  },
  brand: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 3,
    color: colors.accent,
    marginTop: 12,
  },
  title: {
    fontSize: 40,
    lineHeight: 44,
    letterSpacing: -1.5,
    fontWeight: '800',
    color: colors.ink,
  },
  heading: { fontSize: 21, fontWeight: '700', color: colors.ink },
  body: { fontSize: 15, lineHeight: 23, color: colors.ink },
  muted: { fontSize: 13, lineHeight: 21, color: colors.muted },
  card: {
    padding: 20,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: '#fff',
    gap: 14,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 10,
  },
  metric: {
    fontSize: 36,
    fontWeight: '800',
    color: colors.ink,
    letterSpacing: -1,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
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
    backgroundColor: '#fff',
  },
  button: {
    minHeight: 46,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: colors.soft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { fontSize: 14, fontWeight: '700', color: colors.accent },
  error: { color: '#a52222', fontSize: 14, lineHeight: 22 },
  bar: {
    height: 8,
    backgroundColor: colors.soft,
    borderRadius: 5,
    overflow: 'hidden',
  },
  fill: { height: 8, backgroundColor: colors.accent, borderRadius: 5 },
  divider: { height: 14 },
});

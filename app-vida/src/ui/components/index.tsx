import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/ui/theme/ThemeProvider';
import { font, radius, space, touch } from '@/ui/theme/tokens';

export function Screen({ children, footer }: { children: ReactNode; footer?: ReactNode }) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: theme.bg, paddingTop: insets.top }}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
      {footer ? <View style={styles.footer}>{footer}</View> : null}
    </View>
  );
}

export function Title({ children, caption }: { children: string; caption?: string }) {
  const { theme } = useTheme();
  return (
    <View style={{ marginBottom: space.lg }}>
      <View style={[styles.titleBar, { borderLeftColor: theme.muted }]}>
        <Text accessibilityRole="header" style={[styles.title, { color: theme.ink }]}>
          {children}
        </Text>
      </View>
      {caption ? <Text style={[styles.caption, { color: theme.ink2 }]}>{caption}</Text> : null}
    </View>
  );
}

export function Section({ children }: { children: string }) {
  const { theme } = useTheme();
  return (
    <View style={[styles.section, { backgroundColor: theme.surface }]}>
      <Text accessibilityRole="header" style={{ fontFamily: font.mono, fontSize: font.section, color: theme.ink2 }}>
        {children}
      </Text>
    </View>
  );
}

export function Check({ checked, hidden }: { checked: boolean; hidden?: boolean }) {
  const { theme } = useTheme();
  if (hidden) return <View style={styles.check} />;
  return (
    <View
      style={[
        styles.check,
        styles.checkRing,
        { borderColor: checked ? theme.accent : theme.muted, backgroundColor: checked ? theme.accentSoft : 'transparent' },
      ]}
    >
      {checked ? <Text style={{ fontSize: 12, lineHeight: 14, color: theme.ink }}>✓</Text> : null}
    </View>
  );
}

type RowProps = {
  title: string;
  lead?: ReactNode;
  label?: string;
  right?: string;
  muted?: boolean;
  bold?: boolean;
  chevron?: boolean;
  onPress?: () => void;
  onLongPress?: () => void;
  accessibilityLabel?: string;
  accessibilityState?: { checked?: boolean; selected?: boolean };
  accessibilityRole?: 'button' | 'checkbox' | 'radio';
};

export function Row(p: RowProps) {
  const { theme } = useTheme();
  const body = (
    <>
      {p.lead}
      {p.label ? <Text style={[styles.rowLabel, { color: theme.ink2 }]}>{p.label}</Text> : null}
      <Text numberOfLines={1} style={[styles.rowTitle, { color: p.muted ? theme.ink2 : theme.ink, fontWeight: p.bold ? '600' : '400' }]}>
        {p.title}
      </Text>
      {p.right ? <Text style={[styles.rowRight, { color: theme.ink2 }]}>{p.right}</Text> : null}
      {p.chevron ? <Text style={{ color: theme.ink2, fontSize: 15 }}>›</Text> : null}
    </>
  );
  if (!p.onPress) return <View style={styles.row}>{body}</View>;
  return (
    <Pressable
      onPress={p.onPress}
      onLongPress={p.onLongPress}
      accessibilityRole={p.accessibilityRole ?? 'button'}
      accessibilityLabel={p.accessibilityLabel}
      accessibilityState={p.accessibilityState}
      style={({ pressed }) => [styles.row, pressed && { opacity: 0.55 }]}
    >
      {body}
    </Pressable>
  );
}

export function PrimaryButton({ label, onPress, disabled, style }: { label: string; onPress: () => void; disabled?: boolean; style?: StyleProp<ViewStyle> }) {
  const { theme } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      style={({ pressed }) => [styles.button, { backgroundColor: theme.button, opacity: disabled ? 0.35 : pressed ? 0.8 : 1 }, style]}
    >
      <Text style={{ color: theme.buttonInk, fontSize: font.body, fontWeight: '600' }}>{label}</Text>
    </Pressable>
  );
}

export function Empty({ children }: { children: string }) {
  const { theme } = useTheme();
  return <Text style={{ color: theme.ink2, fontSize: font.body, paddingVertical: space.md }}>{children}</Text>;
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: space.xl, paddingTop: space.xxl, paddingBottom: space.xxl },
  footer: { paddingHorizontal: space.xl, paddingVertical: space.sm },
  titleBar: { borderLeftWidth: 4, paddingLeft: 10 },
  title: { fontSize: font.title, fontWeight: '700', letterSpacing: -0.6 },
  caption: { fontSize: font.small, marginTop: space.sm, fontVariant: ['tabular-nums'] },
  section: { borderRadius: radius.sm, paddingVertical: 5, paddingHorizontal: space.md, marginTop: space.xxl, marginBottom: space.sm },
  check: { width: 22, height: 22 },
  checkRing: { borderRadius: 11, borderWidth: 1.2, alignItems: 'center', justifyContent: 'center' },
  row: { minHeight: touch, flexDirection: 'row', alignItems: 'center', gap: space.md },
  rowLabel: { width: 34, fontSize: 12, letterSpacing: 0.5, textTransform: 'uppercase' },
  rowTitle: { flex: 1, fontSize: font.body },
  rowRight: { fontSize: font.small, fontVariant: ['tabular-nums'] },
  button: { minHeight: 50, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center' },
});

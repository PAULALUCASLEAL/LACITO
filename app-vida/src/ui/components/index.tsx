import { useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View, type StyleProp, type ViewStyle } from 'react-native';
import { useRouter } from 'expo-router';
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
  /** Separate tap target for the leading control (the tick), so the row itself can open a detail. */
  onLeadPress?: () => void;
  leadLabel?: string;
  leadChecked?: boolean;
  strike?: boolean;
  accessibilityLabel?: string;
  accessibilityState?: { checked?: boolean; selected?: boolean };
  accessibilityRole?: 'button' | 'checkbox' | 'radio';
};

export function Row(p: RowProps) {
  const { theme } = useTheme();
  const lead =
    p.lead && p.onLeadPress ? (
      <Pressable
        onPress={p.onLeadPress}
        accessibilityRole="checkbox"
        accessibilityLabel={p.leadLabel ?? p.title}
        accessibilityState={{ checked: !!p.leadChecked }}
        hitSlop={11}
      >
        {p.lead}
      </Pressable>
    ) : (
      p.lead
    );
  if (p.onLeadPress) {
    return (
      <View style={styles.row}>
        {lead}
        <Pressable onPress={p.onPress} onLongPress={p.onLongPress} accessibilityRole="button" accessibilityLabel={p.accessibilityLabel} style={({ pressed }) => [styles.rowInner, pressed && { opacity: 0.55 }]}>
          {p.label ? <Text style={[styles.rowLabel, { color: theme.ink2 }]}>{p.label}</Text> : null}
          <Text numberOfLines={1} style={[styles.rowTitle, { color: p.muted ? theme.ink2 : theme.ink, fontWeight: p.bold ? '600' : '400', textDecorationLine: p.strike ? 'line-through' : 'none' }]}>{p.title}</Text>
          {p.right ? <Text style={[styles.rowRight, { color: theme.ink2 }]}>{p.right}</Text> : null}
          {p.chevron ? <Text style={{ color: theme.ink2, fontSize: 15 }}>›</Text> : null}
        </Pressable>
      </View>
    );
  }
  const body = (
    <>
      {lead}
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
  rowInner: { flex: 1, minHeight: touch, flexDirection: 'row', alignItems: 'center', gap: space.md },
  back: { width: 44, height: 44, justifyContent: 'center', marginTop: -16, marginBottom: 8 },
  add: { flex: 1, minHeight: touch, fontSize: font.body, padding: 0 },
  seg: { flexDirection: 'row', borderRadius: 9, padding: 2, marginBottom: space.lg },
  segItem: { flex: 1, minHeight: 34, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },
  rowLabel: { width: 34, fontSize: 12, letterSpacing: 0.5, textTransform: 'uppercase' },
  rowTitle: { flex: 1, fontSize: font.body },
  rowRight: { fontSize: font.small, fontVariant: ['tabular-nums'] },
  button: { minHeight: 50, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center' },
});

export function BackButton() {
  const router = useRouter();
  const { theme } = useTheme();
  return (
    <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Volver" hitSlop={12} style={styles.back}>
      <Text style={{ fontSize: 22, color: theme.ink }}>‹</Text>
    </Pressable>
  );
}

/** One-line "type and press return" row for adding items without leaving the list. */
export function InlineAdd({ placeholder, onSubmit }: { placeholder: string; onSubmit: (text: string) => void }) {
  const { theme } = useTheme();
  const [text, setText] = useState('');
  const submit = () => {
    if (text.trim()) onSubmit(text);
    setText('');
  };
  return (
    <View style={styles.row}>
      <Text style={{ width: 22, textAlign: 'center', color: theme.ink2, fontSize: 18 }}>+</Text>
      <TextInput
        value={text}
        onChangeText={setText}
        onSubmitEditing={submit}
        placeholder={placeholder}
        placeholderTextColor={theme.ink2}
        accessibilityLabel={placeholder}
        returnKeyType="done"
        blurOnSubmit={false}
        style={[styles.add, { color: theme.ink }]}
      />
    </View>
  );
}

export function Segmented<T extends string>({ options, value, onChange }: { options: readonly { value: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  const { theme } = useTheme();
  return (
    <View accessibilityRole="tablist" style={[styles.seg, { backgroundColor: theme.surface }]}>
      {options.map((o) => {
        const selected = o.value === value;
        return (
          <Pressable key={o.value} onPress={() => onChange(o.value)} accessibilityRole="tab" accessibilityState={{ selected }} style={[styles.segItem, selected && { backgroundColor: theme.bg }]}>
            <Text style={{ fontSize: 13, color: selected ? theme.ink : theme.ink2, fontWeight: selected ? '600' : '500' }}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

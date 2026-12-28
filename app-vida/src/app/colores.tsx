import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import { Check, Row, Screen, Section, Title } from '@/ui/components';
import { useTheme } from '@/ui/theme/ThemeProvider';
import { THEMES, type Theme } from '@/ui/theme/themes';

function Swatches({ t }: { t: Theme }) {
  const { theme } = useTheme();
  const ring = { borderColor: theme.bg, borderWidth: 2 };
  return (
    <View style={{ flexDirection: 'row' }}>
      <View style={[styles.dot, ring, { backgroundColor: t.dark ? t.bg : t.accent }]} />
      <View style={[styles.dot, ring, { backgroundColor: t.dark ? t.accent : t.second, marginLeft: -8 }]} />
    </View>
  );
}

export default function ColorsScreen() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const group = (dark: boolean) =>
    THEMES.filter((t) => t.dark === dark).map((t) => (
      <Row
        key={t.id}
        lead={<Swatches t={t} />}
        title={t.name}
        onPress={() => setTheme(t.id)}
        accessibilityRole="radio"
        accessibilityState={{ selected: t.id === theme.id }}
      />
    ));
  const selectedMark = (list: ReturnType<typeof group>) =>
    list.map((row) => (
      <View key={row.key} style={styles.line}>
        <View style={{ flex: 1 }}>{row}</View>
        <Check checked={row.key === theme.id} />
      </View>
    ));
  return (
    <Screen>
      <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Volver" hitSlop={12} style={styles.back}>
        <Text style={{ fontSize: 22, color: theme.ink }}>‹</Text>
      </Pressable>
      <Title>Colores</Title>
      <Section>Claros</Section>
      {selectedMark(group(false))}
      <Section>Oscuros</Section>
      {selectedMark(group(true))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  dot: { width: 24, height: 24, borderRadius: 12 },
  line: { flexDirection: 'row', alignItems: 'center' },
  back: { width: 44, height: 44, justifyContent: 'center', marginTop: -16, marginBottom: 8 },
});

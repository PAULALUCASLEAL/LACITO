import { StyleSheet, View } from 'react-native';

import { Check, Row, Section } from '@/ui/components';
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

/** Every colour combination, applied as soon as it is tapped. */
export function ThemeList() {
  const { theme, setTheme } = useTheme();
  const group = (dark: boolean) =>
    THEMES.filter((t) => t.dark === dark).map((t) => (
      <View key={t.id} style={styles.line}>
        <View style={{ flex: 1 }}>
          <Row
            lead={<Swatches t={t} />}
            title={t.name}
            onPress={() => setTheme(t.id)}
            accessibilityRole="radio"
            accessibilityState={{ selected: t.id === theme.id }}
          />
        </View>
        <Check checked={t.id === theme.id} />
      </View>
    ));
  return (
    <>
      <Section>Claros</Section>
      {group(false)}
      <Section>Oscuros</Section>
      {group(true)}
    </>
  );
}

const styles = StyleSheet.create({
  dot: { width: 24, height: 24, borderRadius: 12 },
  line: { flexDirection: 'row', alignItems: 'center' },
});

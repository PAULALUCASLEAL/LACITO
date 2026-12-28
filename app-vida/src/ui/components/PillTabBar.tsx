import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/ui/theme/ThemeProvider';
import { radius, space } from '@/ui/theme/tokens';

type TabBarProps = {
  state: { index: number; routes: readonly { key: string; name: string }[] };
  descriptors: Record<string, { options: { title?: string } }>;
  navigateToTab: (routeKey: string) => void;
};

/** Text-only pill tab bar, as in the approved design. */
export function PillTabBar({ state, descriptors, navigateToTab }: TabBarProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <View style={{ backgroundColor: theme.bg, paddingBottom: Math.max(insets.bottom, space.md), paddingHorizontal: space.lg, paddingTop: space.xs }}>
      <View accessibilityRole="tablist" style={[styles.bar, { backgroundColor: theme.surface }]}>
        {state.routes.map((route, i) => {
          const selected = state.index === i;
          const label = descriptors[route.key]?.options.title ?? route.name;
          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              onPress={() => navigateToTab(route.key)}
              style={[styles.tab, selected && { backgroundColor: theme.bg }]}
            >
              <Text style={{ fontSize: 13, color: selected ? theme.ink : theme.ink2, fontWeight: selected ? '600' : '400' }}>{label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', borderRadius: radius.pill, padding: 4 },
  tab: { flex: 1, minHeight: 40, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center' },
});

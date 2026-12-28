import { Pressable, StyleSheet, Text, View } from 'react-native';

import { dayOfMonth, monthGrid, type LocalDate } from '@/core/dates';
import { useTheme } from '@/ui/theme/ThemeProvider';

const LETTERS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'] as const;

type Props = {
  month: LocalDate;
  selected: LocalDate | null;
  today?: LocalDate;
  onSelect: (date: LocalDate) => void;
  /** Up to three dot colours per day. */
  dots?: (date: LocalDate) => readonly string[];
};

export function MonthGrid({ month, selected, today, onSelect, dots }: Props) {
  const { theme } = useTheme();
  return (
    <View>
      <View style={styles.week}>
        {LETTERS.map((l) => (
          <Text key={l} style={[styles.cell, { color: theme.ink2, fontSize: 12 }]}>{l}</Text>
        ))}
      </View>
      {monthGrid(month).map((week, i) => (
        <View key={i} style={styles.week}>
          {week.map((date, j) => {
            if (!date) return <View key={j} style={styles.cell} />;
            const isSelected = date === selected;
            const marks = dots?.(date).slice(0, 3) ?? [];
            return (
              <Pressable
                key={date}
                onPress={() => onSelect(date)}
                accessibilityRole="button"
                accessibilityLabel={`Día ${dayOfMonth(date)}`}
                accessibilityState={{ selected: isSelected }}
                style={styles.cell}
              >
                <View style={[styles.num, isSelected && { backgroundColor: theme.ink }]}>
                  <Text style={{ fontSize: 15, fontWeight: date === today ? '700' : '400', color: isSelected ? theme.bg : theme.ink, fontVariant: ['tabular-nums'] }}>
                    {dayOfMonth(date)}
                  </Text>
                </View>
                <View style={styles.dots}>
                  {marks.map((c, k) => (
                    <View key={k} style={[styles.dot, { backgroundColor: c }]} />
                  ))}
                </View>
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  week: { flexDirection: 'row' },
  cell: { flex: 1, alignItems: 'center', textAlign: 'center', paddingVertical: 3 },
  num: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  dots: { flexDirection: 'row', gap: 3, height: 6, marginTop: 2 },
  dot: { width: 5, height: 5, borderRadius: 3 },
});

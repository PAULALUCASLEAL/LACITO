import { StyleSheet, Text, View } from 'react-native';

import { addDays, dayOfMonth, formatWeekRange } from '@/core/dates';
import { useTrainingWeek } from '@/features/training/data/useTrainingWeek';
import { Empty, Row, Screen, Section, Title } from '@/ui/components';
import { useTheme } from '@/ui/theme/ThemeProvider';

const LETTERS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'] as const;

export default function AgendaScreen() {
  const { theme } = useTheme();
  const { week, monday, today } = useTrainingWeek();
  const items = week?.days.find((d) => d.date === today)?.items ?? [];
  return (
    <Screen>
      <Title caption={formatWeekRange(monday)}>Agenda</Title>
      <View style={styles.strip}>
        {LETTERS.map((letter, i) => {
          const date = addDays(monday, i);
          const selected = date === today;
          return (
            <View key={date} style={[styles.day, selected && { backgroundColor: theme.ink }]}>
              <Text style={{ fontSize: 11, color: selected ? theme.bg : theme.ink2 }}>{letter}</Text>
              <Text style={{ fontSize: 15, fontWeight: '600', color: selected ? theme.bg : theme.ink }}>{dayOfMonth(date)}</Text>
            </View>
          );
        })}
      </View>
      <Section>Hoy</Section>
      {items.length === 0 ? <Empty>Sin eventos</Empty> : null}
      {items.map((item) => (
        <Row key={item.entryId} title={item.name} right={item.minutes ? `${item.minutes} min` : undefined} />
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  strip: { flexDirection: 'row', justifyContent: 'space-between' },
  day: { width: 40, paddingVertical: 6, borderRadius: 12, alignItems: 'center', gap: 2 },
});

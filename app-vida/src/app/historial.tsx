import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';

import { addMonths, firstOfMonth, formatMonthYear, formatShortDate, toLocalDate, type LocalDate } from '@/core/dates';
import { listHistory, type SessionHeader } from '@/features/training/data/sessionRepo';
import { BackButton, Empty, Row, Screen, Section, Title } from '@/ui/components';
import { MonthGrid } from '@/ui/components/MonthGrid';
import { useTheme } from '@/ui/theme/ThemeProvider';

export default function HistoryScreen() {
  const db = useSQLiteContext();
  const router = useRouter();
  const { theme } = useTheme();
  const [today] = useState<LocalDate>(() => toLocalDate(new Date()));
  const [month, setMonth] = useState<LocalDate>(firstOfMonth(today));
  const [sessions, setSessions] = useState<SessionHeader[]>([]);

  useFocusEffect(
    useCallback(() => {
      void listHistory(db, 2000).then(setSessions);
    }, [db]),
  );

  const prefix = month.slice(0, 7);
  const inMonth = sessions.filter((s) => s.localDate.startsWith(prefix));
  const days = new Set(inMonth.map((s) => s.localDate));

  return (
    <Screen>
      <BackButton />
      <Title caption={`${inMonth.length} ${inMonth.length === 1 ? 'entreno' : 'entrenos'} · ${days.size} ${days.size === 1 ? 'día' : 'días'}`}>{formatMonthYear(month)}</Title>
      <View style={styles.nav}>
        <Pressable onPress={() => setMonth(addMonths(month, -1))} accessibilityRole="button" accessibilityLabel="Mes anterior" hitSlop={10} style={styles.arrow}>
          <Text style={{ fontSize: 20, color: theme.ink }}>‹</Text>
        </Pressable>
        <Pressable onPress={() => setMonth(addMonths(month, 1))} accessibilityRole="button" accessibilityLabel="Mes siguiente" hitSlop={10} style={styles.arrow}>
          <Text style={{ fontSize: 20, color: theme.ink }}>›</Text>
        </Pressable>
      </View>
      <MonthGrid month={month} selected={null} today={today} onSelect={() => {}} dots={(date) => (days.has(date) ? [theme.accent] : [])} />
      <Section>Entrenos</Section>
      {inMonth.length === 0 ? <Empty>Sin entrenos</Empty> : null}
      {inMonth.map((s) => (
        <Row
          key={s.id}
          title={s.name}
          right={formatShortDate(s.localDate)}
          chevron
          onPress={() => router.push({ pathname: '/resumen/[id]', params: { id: s.id } })}
        />
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  nav: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8, marginTop: -8 },
  arrow: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
});

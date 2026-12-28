import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';

import { addDays, addMonths, dayOfMonth, firstOfMonth, formatMonthYear, formatShortDate, formatWeekRange, mondayOf, toLocalDate, type LocalDate } from '@/core/dates';
import { deleteEvent } from '@/features/agenda/data/agendaRepo';
import { useAgenda } from '@/features/agenda/data/useAgenda';
import { eventsOn, eventTitle } from '@/features/agenda/domain/events';
import { layoutWeek } from '@/features/agenda/domain/weekLayout';
import { EventRow } from '@/features/agenda/ui/EventRow';
import { WeekGrid } from '@/features/agenda/ui/WeekGrid';
import { Empty, PrimaryButton, Screen, Section, Segmented, Title } from '@/ui/components';
import { MonthGrid } from '@/ui/components/MonthGrid';
import { useTheme } from '@/ui/theme/ThemeProvider';

const LETTERS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'] as const;
type View_ = 'day' | 'week' | 'month';
const VIEWS = [{ value: 'day', label: 'Día' }, { value: 'week', label: 'Semana' }, { value: 'month', label: 'Mes' }] as const;

export default function AgendaScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const db = useSQLiteContext();
  const [today] = useState<LocalDate>(() => toLocalDate(new Date()));
  const [selected, setSelected] = useState<LocalDate>(today);
  const [view, setView] = useState<View_>('day');
  const [month, setMonth] = useState<LocalDate>(firstOfMonth(today));

  const monday = mondayOf(selected);
  const from = view === 'month' ? month : monday;
  const to = view === 'month' ? addDays(addMonths(month, 1), -1) : addDays(monday, 6);
  const { events, typeOf, reload } = useAgenda(from, to);
  const dayEvents = eventsOn(events, selected);

  const confirmDelete = (id: string, title: string) =>
    Alert.alert('Eliminar evento', title, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => void deleteEvent(db, id).then(reload) },
    ]);

  const dots = (date: LocalDate) => eventsOn(events, date).map((e) => typeOf(e)?.color ?? theme.muted);

  return (
    <Screen footer={<PrimaryButton label="Nuevo evento" onPress={() => router.push({ pathname: '/evento-nuevo', params: { date: selected } })} />}>
      <Title>{view === 'day' ? 'Agenda' : view === 'week' ? formatWeekRange(monday) : formatMonthYear(month)}</Title>
      <Segmented options={VIEWS} value={view} onChange={setView} />
      {view === 'day' ? (
        <View style={styles.strip}>
          {LETTERS.map((letter, i) => {
            const date = addDays(monday, i);
            const isSelected = date === selected;
            const marks = dots(date).slice(0, 3);
            return (
              <Pressable key={date} onPress={() => setSelected(date)} accessibilityRole="button" accessibilityLabel={formatShortDate(date)} accessibilityState={{ selected: isSelected }} style={[styles.day, isSelected && { backgroundColor: theme.ink }]}>
                <Text style={{ fontSize: 11, color: isSelected ? theme.bg : theme.ink2 }}>{letter}</Text>
                <Text style={{ fontSize: 15, fontWeight: '600', color: isSelected ? theme.bg : theme.ink }}>{dayOfMonth(date)}</Text>
                <View style={styles.dots}>
                  {marks.map((c, k) => (
                    <View key={k} style={[styles.dot, { backgroundColor: c }]} />
                  ))}
                </View>
              </Pressable>
            );
          })}
        </View>
      ) : view === 'week' ? (
        <>
          <View style={styles.monthNav}>
            <Pressable onPress={() => setSelected(addDays(selected, -7))} accessibilityRole="button" accessibilityLabel="Semana anterior" hitSlop={10} style={styles.arrow}>
              <Text style={{ fontSize: 20, color: theme.ink }}>‹</Text>
            </Pressable>
            <Pressable onPress={() => setSelected(addDays(selected, 7))} accessibilityRole="button" accessibilityLabel="Semana siguiente" hitSlop={10} style={styles.arrow}>
              <Text style={{ fontSize: 20, color: theme.ink }}>›</Text>
            </Pressable>
          </View>
          <WeekGrid
            layout={layoutWeek(monday, events)}
            today={today}
            selected={selected}
            typeOf={typeOf}
            onSelectDay={(date) => {
              setSelected(date);
              setView('day');
            }}
            onLongPressEvent={(e) => confirmDelete(e.id, eventTitle(e, typeOf(e)))}
          />
        </>
      ) : (
        <>
          <View style={styles.monthNav}>
            <Pressable onPress={() => setMonth(addMonths(month, -1))} accessibilityRole="button" accessibilityLabel="Mes anterior" hitSlop={10} style={styles.arrow}>
              <Text style={{ fontSize: 20, color: theme.ink }}>‹</Text>
            </Pressable>
            <Pressable onPress={() => setMonth(addMonths(month, 1))} accessibilityRole="button" accessibilityLabel="Mes siguiente" hitSlop={10} style={styles.arrow}>
              <Text style={{ fontSize: 20, color: theme.ink }}>›</Text>
            </Pressable>
          </View>
          <MonthGrid month={month} selected={selected} today={today} onSelect={setSelected} dots={dots} />
        </>
      )}
      {view !== 'week' ? (
        <>
        <Section>{formatShortDate(selected)}</Section>
          {dayEvents.length === 0 ? <Empty>Sin eventos</Empty> : null}
          {dayEvents.map((e) => (
            <EventRow key={e.id} event={e} type={typeOf(e)} onPress={() => router.push({ pathname: '/evento-nuevo', params: { id: e.id } })} onLongPress={() => confirmDelete(e.id, eventTitle(e, typeOf(e)))} />
          ))}
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  strip: { flexDirection: 'row', justifyContent: 'space-between' },
  day: { width: 42, minHeight: 58, paddingVertical: 6, borderRadius: 12, alignItems: 'center', gap: 2 },
  dots: { flexDirection: 'row', gap: 3, height: 5 },
  dot: { width: 5, height: 5, borderRadius: 3 },
  monthNav: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8, marginTop: -8 },
  arrow: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
});

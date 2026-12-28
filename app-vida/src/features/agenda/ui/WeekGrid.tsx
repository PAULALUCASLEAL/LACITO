import { Pressable, StyleSheet, Text, View } from 'react-native';

import { dayOfMonth, formatShortDate, type LocalDate } from '@/core/dates';
import { useTheme } from '@/ui/theme/ThemeProvider';
import { eventTimeLabel, eventTitle, type CalendarEvent, type EventType } from '../domain/events';
import type { WeekLayout } from '../domain/weekLayout';

const LETTERS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'] as const;
const HOUR = 44;
const GUTTER = 30;

type Props = {
  layout: WeekLayout;
  today: LocalDate;
  selected: LocalDate;
  typeOf: (e: CalendarEvent) => EventType | undefined;
  onSelectDay: (date: LocalDate) => void;
  onLongPressEvent: (e: CalendarEvent) => void;
};

export function WeekGrid({ layout, today, selected, typeOf, onSelectDay, onLongPressEvent }: Props) {
  const { theme } = useTheme();
  const hours = Array.from({ length: layout.endHour - layout.startHour }, (_, i) => layout.startHour + i);
  const hasAllDay = layout.days.some((d) => d.allDay.length > 0);
  // Pastel fills stay translucent so the hour lines show through.
  const fill = (color: string | undefined) => `${color ?? theme.muted}${theme.dark ? '66' : 'B3'}`;
  const label = (e: CalendarEvent) => {
    const type = typeOf(e);
    return [type?.name, eventTitle(e, type), eventTimeLabel(e)].filter((x, i, a) => x && a.indexOf(x) === i).join(', ');
  };

  return (
    <View>
      <View style={styles.row}>
        <View style={{ width: GUTTER }} />
        {layout.days.map((d, i) => {
          const isSelected = d.date === selected;
          return (
            <Pressable key={d.date} onPress={() => onSelectDay(d.date)} accessibilityRole="button" accessibilityLabel={formatShortDate(d.date)} accessibilityState={{ selected: isSelected }} style={styles.head}>
              <Text style={{ fontSize: 11, color: theme.ink2 }}>{LETTERS[i]}</Text>
              <View style={[styles.num, isSelected && { backgroundColor: theme.ink }]}>
                <Text style={{ fontSize: 14, fontWeight: d.date === today ? '700' : '500', color: isSelected ? theme.bg : theme.ink, fontVariant: ['tabular-nums'] }}>{dayOfMonth(d.date)}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      {hasAllDay ? (
        <View style={[styles.row, { paddingBottom: 4 }]}>
          <View style={{ width: GUTTER }} />
          {layout.days.map((d) => (
            <View key={d.date} style={styles.allDay}>
              {d.allDay.map((e) => {
                const type = typeOf(e);
                return (
                  <Pressable key={e.id} onPress={() => onSelectDay(d.date)} onLongPress={() => onLongPressEvent(e)} accessibilityRole="button" accessibilityLabel={label(e)} style={[styles.chip, { backgroundColor: fill(type?.color) }]}>
                    <Text style={{ fontSize: 10, fontWeight: '700', color: theme.ink }}>{type?.letter ?? '·'}</Text>
                  </Pressable>
                );
              })}
            </View>
          ))}
        </View>
      ) : null}

      <View style={[styles.row, { height: hours.length * HOUR }]}>
        <View style={{ width: GUTTER }}>
          {hours.map((h, i) => (
            <Text key={h} style={[styles.hour, { top: i * HOUR - 6, color: theme.ink2 }]}>{h}</Text>
          ))}
        </View>
        <View style={styles.grid}>
          {hours.map((h, i) => (
            <View key={h} style={[styles.hourLine, { top: i * HOUR, backgroundColor: theme.line }]} />
          ))}
          <View style={[styles.hourLine, { top: hours.length * HOUR, backgroundColor: theme.line }]} />
          <View style={StyleSheet.absoluteFill}>
            <View style={[styles.row, { flex: 1 }]}>
              {layout.days.map((d) => (
                <View key={d.date} style={styles.dayCol}>
                  {d.timed.map((b) => {
                    const type = typeOf(b.event);
                    const height = ((b.end - b.start) / 60) * HOUR;
                    return (
                      <Pressable
                        key={b.event.id}
                        onPress={() => onSelectDay(d.date)}
                        onLongPress={() => onLongPressEvent(b.event)}
                        accessibilityRole="button"
                        accessibilityLabel={label(b.event)}
                        style={[
                          styles.block,
                          {
                            top: ((b.start - layout.startHour * 60) / 60) * HOUR + 1,
                            height: Math.max(height - 2, 14),
                            left: `${(b.col / b.cols) * 100}%`,
                            width: `${100 / b.cols}%`,
                          },
                        ]}
                      >
                        <View style={[styles.blockInner, { backgroundColor: fill(type?.color) }]}>
                          <Text style={{ fontSize: 10, fontWeight: '700', color: theme.ink }}>{type?.letter ?? '·'}</Text>
                          {height >= 40 && b.cols === 1 ? (
                            <Text numberOfLines={1} style={{ fontSize: 9, lineHeight: 11, color: theme.ink }}>
                              {eventTitle(b.event, type)}
                            </Text>
                          ) : null}
                        </View>
                      </Pressable>
                    );
                  })}
                </View>
              ))}
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  head: { flex: 1, alignItems: 'center', gap: 2, minHeight: 44, paddingBottom: 6 },
  num: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  allDay: { flex: 1, gap: 2, paddingHorizontal: 1 },
  chip: { height: 18, borderRadius: 5, alignItems: 'center', justifyContent: 'center' },
  hour: { position: 'absolute', right: 6, fontSize: 10, fontVariant: ['tabular-nums'] },
  grid: { flex: 1 },
  hourLine: { position: 'absolute', left: 0, right: 0, height: StyleSheet.hairlineWidth },
  dayCol: { flex: 1 },
  block: { position: 'absolute', paddingHorizontal: 1 },
  blockInner: { flex: 1, borderRadius: 6, paddingHorizontal: 3, paddingVertical: 2, overflow: 'hidden' },
});

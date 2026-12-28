import { addDays, type LocalDate } from '@/core/dates';
import { occursOn, type CalendarEvent } from './events';

export type TimedBlock = {
  event: CalendarEvent;
  /** Minutes from midnight. */
  start: number;
  end: number;
  /** Position among events that overlap in time: column `col` of `cols`. */
  col: number;
  cols: number;
};

export type WeekColumn = { date: LocalDate; allDay: CalendarEvent[]; timed: TimedBlock[] };
export type WeekLayout = { days: WeekColumn[]; startHour: number; endHour: number };

const DEFAULT_START = 8;
const DEFAULT_END = 20;
const DEFAULT_MINUTES = 60;

export function toMinutes(time: string): number {
  const [h, m] = time.split(':');
  return Number(h) * 60 + Number(m ?? '0');
}

function isTimed(event: CalendarEvent): boolean {
  return event.startTime !== null && event.endDate === null;
}

/** Places a day's timed events side by side when they overlap. */
export function layoutDay(events: readonly CalendarEvent[]): TimedBlock[] {
  const blocks = events
    .filter(isTimed)
    .map((event) => {
      const start = toMinutes(event.startTime ?? '00:00');
      const end = event.endTime ? toMinutes(event.endTime) : start + DEFAULT_MINUTES;
      return { event, start, end: Math.min(Math.max(end, start + 15), 24 * 60), col: 0, cols: 1 };
    })
    .sort((a, b) => a.start - b.start || b.end - a.end || a.event.id.localeCompare(b.event.id));

  let cluster: TimedBlock[] = [];
  let clusterEnd = -1;
  const close = () => {
    const cols = cluster.reduce((n, b) => Math.max(n, b.col + 1), 0);
    for (const b of cluster) b.cols = cols;
    cluster = [];
  };
  for (const block of blocks) {
    if (cluster.length > 0 && block.start >= clusterEnd) close();
    const taken = new Set(cluster.filter((b) => b.end > block.start).map((b) => b.col));
    let col = 0;
    while (taken.has(col)) col += 1;
    block.col = col;
    cluster.push(block);
    clusterEnd = Math.max(clusterEnd, block.end);
  }
  close();
  return blocks;
}

/** A Monday-to-Sunday grid. Shows 8–20 h and widens to fit earlier or later events. */
export function layoutWeek(monday: LocalDate, events: readonly CalendarEvent[]): WeekLayout {
  const days: WeekColumn[] = [];
  for (let i = 0; i < 7; i += 1) {
    const date = addDays(monday, i);
    const dayEvents = events.filter((e) => occursOn(e, date));
    days.push({
      date,
      allDay: dayEvents.filter((e) => !isTimed(e)).sort((a, b) => a.id.localeCompare(b.id)),
      timed: layoutDay(dayEvents),
    });
  }
  const blocks = days.flatMap((d) => d.timed);
  const startHour = Math.min(DEFAULT_START, ...blocks.map((b) => Math.floor(b.start / 60)));
  const endHour = Math.max(DEFAULT_END, ...blocks.map((b) => Math.ceil(b.end / 60)));
  return { days, startHour, endHour };
}

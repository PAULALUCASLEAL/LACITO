import type { LocalDate } from '@/core/dates';
import type { EventField } from './eventTypes';

export type EventType = { id: string; key: string; name: string; letter: string; color: string; fields: readonly EventField[] };

export type CalendarEvent = {
  id: string;
  typeId: string;
  localDate: LocalDate;
  endDate: LocalDate | null;
  startTime: string | null;
  endTime: string | null;
  details: Record<string, string>;
};

export type EventDraft = Omit<CalendarEvent, 'id'>;

/** True when the event happens on `date` (multi-day events cover every day in their range). */
export function occursOn(event: CalendarEvent, date: LocalDate): boolean {
  return event.localDate <= date && date <= (event.endDate ?? event.localDate);
}

/** Events of one day: all-day first, then by start time. */
export function eventsOn(events: readonly CalendarEvent[], date: LocalDate): CalendarEvent[] {
  return events
    .filter((e) => occursOn(e, date))
    .sort((a, b) => (a.startTime ?? '').localeCompare(b.startTime ?? '') || a.id.localeCompare(b.id));
}

/** Main line: the first text detail the person filled in, else the type name. */
export function eventTitle(event: CalendarEvent, type: EventType | undefined): string {
  for (const field of type?.fields ?? []) {
    if (field.kind !== 'text') continue;
    const value = event.details[field.key]?.trim();
    if (value) return value;
  }
  return type?.name ?? 'Evento';
}

/** Right-hand label: `10:00`, `08:00–15:00` or empty for all-day events. */
export function eventTimeLabel(event: CalendarEvent): string {
  if (!event.startTime) return '';
  return event.endTime ? `${event.startTime}–${event.endTime}` : event.startTime;
}

export type DraftError = 'endBeforeStart' | 'endTimeBeforeStart' | 'endTimeWithoutStart';

export function validateDraft(draft: EventDraft): DraftError | null {
  if (draft.endDate && draft.endDate < draft.localDate) return 'endBeforeStart';
  if (draft.endTime && !draft.startTime) return 'endTimeWithoutStart';
  if (draft.endTime && draft.startTime && draft.endTime <= draft.startTime) return 'endTimeBeforeStart';
  return null;
}

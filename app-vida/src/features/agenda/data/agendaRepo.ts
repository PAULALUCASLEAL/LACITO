import type { SQLiteDatabase } from 'expo-sqlite';

import type { LocalDate } from '@/core/dates';
import { newId, nowIso } from '@/core/ids';
import { DEFAULT_EVENT_TYPES, type EventField } from '../domain/eventTypes';
import type { CalendarEvent, EventDraft, EventType } from '../domain/events';

type TypeRow = { id: string; key: string; name: string; letter: string; color: string; fieldsJson: string };
type EventRow = Omit<CalendarEvent, 'details'> & { detailsJson: string };

function parseJson<T>(text: string, fallback: T): T {
  try {
    return JSON.parse(text) as T;
  } catch {
    return fallback;
  }
}

/** Gives a new account the preset types. Types the person already has are left untouched. */
export async function ensureDefaultEventTypes(db: SQLiteDatabase): Promise<void> {
  const row = await db.getFirstAsync<{ n: number }>('SELECT COUNT(*) AS n FROM event_types');
  if ((row?.n ?? 0) > 0) return;
  const now = nowIso();
  await db.withTransactionAsync(async () => {
    for (const [i, t] of DEFAULT_EVENT_TYPES.entries()) {
      await db.runAsync(
        'INSERT INTO event_types (id, key, name, letter, color, fields_json, position, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [newId(), t.key, t.name, t.letter, t.color, JSON.stringify(t.fields), i, now, now],
      );
    }
  });
}

export async function listEventTypes(db: SQLiteDatabase): Promise<EventType[]> {
  const rows = await db.getAllAsync<TypeRow>(
    'SELECT id, key, name, letter, color, fields_json AS fieldsJson FROM event_types WHERE deleted_at IS NULL ORDER BY position',
  );
  return rows.map((r) => ({ id: r.id, key: r.key, name: r.name, letter: r.letter, color: r.color, fields: parseJson<EventField[]>(r.fieldsJson, []) }));
}

export async function setEventTypeColor(db: SQLiteDatabase, typeId: string, color: string): Promise<void> {
  await db.runAsync('UPDATE event_types SET color = ?, updated_at = ? WHERE id = ?', [color, nowIso(), typeId]);
}

/** Events touching the inclusive range [from, to]. */
export async function listEventsBetween(db: SQLiteDatabase, from: LocalDate, to: LocalDate): Promise<CalendarEvent[]> {
  const rows = await db.getAllAsync<EventRow>(
    `SELECT id, type_id AS typeId, local_date AS localDate, end_date AS endDate, start_time AS startTime,
            end_time AS endTime, details_json AS detailsJson
     FROM calendar_events
     WHERE deleted_at IS NULL AND local_date <= ? AND COALESCE(end_date, local_date) >= ?`,
    [to, from],
  );
  return rows.map(({ detailsJson, ...e }) => ({ ...e, details: parseJson<Record<string, string>>(detailsJson, {}) }));
}

export async function addEvent(db: SQLiteDatabase, draft: EventDraft): Promise<void> {
  const now = nowIso();
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  await db.runAsync(
    `INSERT INTO calendar_events (id, type_id, local_date, end_date, start_time, end_time, all_day, timezone, details_json, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [newId(), draft.typeId, draft.localDate, draft.endDate, draft.startTime, draft.endTime, draft.startTime ? 0 : 1, timezone, JSON.stringify(draft.details), now, now],
  );
}

export async function getEvent(db: SQLiteDatabase, id: string): Promise<CalendarEvent | null> {
  const row = await db.getFirstAsync<EventRow>(
    `SELECT id, type_id AS typeId, local_date AS localDate, end_date AS endDate, start_time AS startTime,
            end_time AS endTime, details_json AS detailsJson
     FROM calendar_events WHERE id = ? AND deleted_at IS NULL`,
    [id],
  );
  if (!row) return null;
  const { detailsJson, ...e } = row;
  return { ...e, details: parseJson<Record<string, string>>(detailsJson, {}) };
}

export async function updateEvent(db: SQLiteDatabase, id: string, draft: EventDraft): Promise<void> {
  await db.runAsync(
    `UPDATE calendar_events SET type_id = ?, local_date = ?, end_date = ?, start_time = ?, end_time = ?, all_day = ?, details_json = ?, updated_at = ?
     WHERE id = ?`,
    [draft.typeId, draft.localDate, draft.endDate, draft.startTime, draft.endTime, draft.startTime ? 0 : 1, JSON.stringify(draft.details), nowIso(), id],
  );
}

export async function deleteEvent(db: SQLiteDatabase, id: string): Promise<void> {
  const now = nowIso();
  await db.runAsync('UPDATE calendar_events SET deleted_at = ?, updated_at = ? WHERE id = ?', [now, now, id]);
}

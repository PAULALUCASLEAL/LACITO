import type { SQLiteDatabase } from 'expo-sqlite';

import { addDays, type LocalDate } from '@/core/dates';
import { newId, nowIso } from '@/core/ids';
import type { CompletedSession, PlanEntry } from '../domain/week';

export async function listPlan(db: SQLiteDatabase): Promise<PlanEntry[]> {
  return db.getAllAsync<PlanEntry>(
    `SELECT e.id AS id, e.weekday AS weekday, t.id AS templateId, t.name AS name, t.estimated_minutes AS minutes
     FROM weekly_plan_entries e JOIN workout_templates t ON t.id = e.template_id
     WHERE e.deleted_at IS NULL AND t.deleted_at IS NULL
     ORDER BY e.weekday, e.created_at`,
  );
}

export async function listSessionsOfWeek(db: SQLiteDatabase, monday: LocalDate): Promise<CompletedSession[]> {
  const rows = await db.getAllAsync<{ id: string; templateId: string | null; localDate: LocalDate; startedAt: string | null }>(
    `SELECT id, template_id AS templateId, local_date AS localDate, started_at AS startedAt FROM workout_sessions
     WHERE deleted_at IS NULL AND status = 'completed' AND local_date BETWEEN ? AND ? ORDER BY completed_at`,
    [monday, addDays(monday, 6)],
  );
  return rows.map((r) => ({ id: r.id, templateId: r.templateId, localDate: r.localDate, logged: r.startedAt !== null }));
}

export async function addPlannedWorkout(
  db: SQLiteDatabase,
  input: { weekday: number; name: string; minutes: number | null },
): Promise<void> {
  const now = nowIso();
  const templateId = newId();
  await db.withTransactionAsync(async () => {
    await db.runAsync(
      'INSERT INTO workout_templates (id, name, estimated_minutes, created_at, updated_at) VALUES (?, ?, ?, ?, ?)',
      [templateId, input.name, input.minutes, now, now],
    );
    await db.runAsync(
      'INSERT INTO weekly_plan_entries (id, weekday, template_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?)',
      [newId(), input.weekday, templateId, now, now],
    );
  });
}

export async function removePlanEntry(db: SQLiteDatabase, entryId: string): Promise<void> {
  const now = nowIso();
  await db.runAsync('UPDATE weekly_plan_entries SET deleted_at = ?, updated_at = ? WHERE id = ?', [now, now, entryId]);
}

/** Records the workout as done. The name is snapshotted so later edits never rewrite history. */
export async function completeWorkout(
  db: SQLiteDatabase,
  input: { templateId: string; name: string; localDate: LocalDate },
): Promise<void> {
  const now = nowIso();
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  await db.runAsync(
    `INSERT INTO workout_sessions (id, template_id, template_name, local_date, timezone, status, completed_at, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, 'completed', ?, ?, ?)`,
    [newId(), input.templateId, input.name, input.localDate, timezone, now, now, now],
  );
}

export async function undoCompletedWorkout(db: SQLiteDatabase, sessionId: string): Promise<void> {
  const now = nowIso();
  await db.runAsync('UPDATE workout_sessions SET deleted_at = ?, updated_at = ? WHERE id = ?', [now, now, sessionId]);
}

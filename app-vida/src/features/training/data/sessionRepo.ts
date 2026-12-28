import type { SQLiteDatabase } from 'expo-sqlite';

import type { LocalDate } from '@/core/dates';
import { newId, nowIso } from '@/core/ids';
import { prefillSets, type BestSet, type SessionSet, type SetValues } from '../domain/session';

export type TemplateExercise = { id: string; exerciseId: string; name: string; position: number; targetSets: number; restSeconds: number };
export type Template = { id: string; name: string; minutes: number | null };
export type SessionHeader = {
  id: string;
  templateId: string | null;
  name: string;
  localDate: LocalDate;
  status: 'in_progress' | 'completed';
  startedAt: string | null;
  completedAt: string | null;
};

const SET_COLUMNS = `id, exercise_id AS exerciseId, exercise_name AS exerciseName, exercise_position AS exercisePosition,
  rest_seconds AS restSeconds, set_number AS setNumber, weight_kg AS weightKg, reps, rir, completed_at AS completedAt`;
const SESSION_COLUMNS = `id, template_id AS templateId, template_name AS name, local_date AS localDate, status,
  started_at AS startedAt, completed_at AS completedAt`;

export async function getTemplate(db: SQLiteDatabase, id: string): Promise<Template | null> {
  return db.getFirstAsync<Template>(
    'SELECT id, name, estimated_minutes AS minutes FROM workout_templates WHERE id = ? AND deleted_at IS NULL',
    [id],
  );
}

export async function listTemplateExercises(db: SQLiteDatabase, templateId: string): Promise<TemplateExercise[]> {
  return db.getAllAsync<TemplateExercise>(
    `SELECT te.id AS id, e.id AS exerciseId, e.name AS name, te.position AS position, te.target_sets AS targetSets, te.rest_seconds AS restSeconds
     FROM workout_template_exercises te JOIN exercises e ON e.id = te.exercise_id
     WHERE te.template_id = ? AND te.deleted_at IS NULL ORDER BY te.position`,
    [templateId],
  );
}

/** Adds an exercise to a routine, reusing an exercise of the same name so its history stays together. */
export async function addTemplateExercise(db: SQLiteDatabase, templateId: string, name: string): Promise<void> {
  const now = nowIso();
  await db.withTransactionAsync(async () => {
    const existing = await db.getFirstAsync<{ id: string }>(
      'SELECT id FROM exercises WHERE deleted_at IS NULL AND name = ? COLLATE NOCASE',
      [name],
    );
    const exerciseId = existing?.id ?? newId();
    if (!existing) {
      await db.runAsync('INSERT INTO exercises (id, name, created_at, updated_at) VALUES (?, ?, ?, ?)', [exerciseId, name, now, now]);
    }
    const next = await db.getFirstAsync<{ next: number }>(
      'SELECT COALESCE(MAX(position), 0) + 1 AS next FROM workout_template_exercises WHERE template_id = ? AND deleted_at IS NULL',
      [templateId],
    );
    await db.runAsync(
      'INSERT INTO workout_template_exercises (id, template_id, exercise_id, position, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)',
      [newId(), templateId, exerciseId, next?.next ?? 1, now, now],
    );
  });
}

/** Names of every exercise the person has used or created. */
export async function listExerciseNames(db: SQLiteDatabase): Promise<string[]> {
  const rows = await db.getAllAsync<{ name: string }>('SELECT name FROM exercises WHERE deleted_at IS NULL ORDER BY name COLLATE NOCASE');
  return rows.map((r) => r.name);
}

export async function setTargetSets(db: SQLiteDatabase, templateExerciseId: string, targetSets: number): Promise<void> {
  await db.runAsync('UPDATE workout_template_exercises SET target_sets = ?, updated_at = ? WHERE id = ?', [
    Math.min(20, Math.max(1, targetSets)),
    nowIso(),
    templateExerciseId,
  ]);
}

export async function removeTemplateExercise(db: SQLiteDatabase, templateExerciseId: string): Promise<void> {
  const now = nowIso();
  await db.runAsync('UPDATE workout_template_exercises SET deleted_at = ?, updated_at = ? WHERE id = ?', [now, now, templateExerciseId]);
}

export async function findSessionInProgress(db: SQLiteDatabase, templateId: string): Promise<string | null> {
  const row = await db.getFirstAsync<{ id: string }>(
    "SELECT id FROM workout_sessions WHERE template_id = ? AND status = 'in_progress' AND deleted_at IS NULL ORDER BY started_at DESC",
    [templateId],
  );
  return row?.id ?? null;
}

/** Completed sets of the most recent finished session that included this exercise. */
async function previousSets(db: SQLiteDatabase, exerciseId: string): Promise<SetValues[]> {
  return db.getAllAsync<SetValues>(
    `SELECT weight_kg AS weightKg, reps, rir FROM session_sets
     WHERE deleted_at IS NULL AND completed_at IS NOT NULL AND exercise_id = ? AND session_id = (
       SELECT s.session_id FROM session_sets s JOIN workout_sessions w ON w.id = s.session_id
       WHERE s.exercise_id = ? AND s.deleted_at IS NULL AND s.completed_at IS NOT NULL
         AND w.status = 'completed' AND w.deleted_at IS NULL
       ORDER BY w.completed_at DESC LIMIT 1)
     ORDER BY set_number`,
    [exerciseId, exerciseId],
  );
}

/** Starts a session and writes its sets up front, so nothing typed in the gym depends on finishing. */
export async function startSession(db: SQLiteDatabase, template: Template, localDate: LocalDate): Promise<string> {
  const now = nowIso();
  const sessionId = newId();
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const exercises = await listTemplateExercises(db, template.id);
  const prefills = await Promise.all(exercises.map(async (e) => prefillSets(e.targetSets, await previousSets(db, e.exerciseId))));
  await db.withTransactionAsync(async () => {
    await db.runAsync(
      `INSERT INTO workout_sessions (id, template_id, template_name, local_date, timezone, status, started_at, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, 'in_progress', ?, ?, ?)`,
      [sessionId, template.id, template.name, localDate, timezone, now, now, now],
    );
    for (const [i, exercise] of exercises.entries()) {
      for (const [j, values] of (prefills[i] ?? []).entries()) {
        await db.runAsync(
          `INSERT INTO session_sets (id, session_id, exercise_id, exercise_name, exercise_position, rest_seconds, set_number, weight_kg, reps, rir, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [newId(), sessionId, exercise.exerciseId, exercise.name, i + 1, exercise.restSeconds, j + 1, values.weightKg, values.reps, values.rir, now, now],
        );
      }
    }
  });
  return sessionId;
}

export async function getSession(db: SQLiteDatabase, id: string): Promise<{ header: SessionHeader | null; sets: SessionSet[] }> {
  const header = await db.getFirstAsync<SessionHeader>(`SELECT ${SESSION_COLUMNS} FROM workout_sessions WHERE id = ? AND deleted_at IS NULL`, [id]);
  const sets = await db.getAllAsync<SessionSet>(
    `SELECT ${SET_COLUMNS} FROM session_sets WHERE session_id = ? AND deleted_at IS NULL ORDER BY exercise_position, set_number`,
    [id],
  );
  return { header, sets };
}

export async function updateSet(db: SQLiteDatabase, id: string, values: SetValues): Promise<void> {
  await db.runAsync('UPDATE session_sets SET weight_kg = ?, reps = ?, rir = ?, updated_at = ? WHERE id = ?', [
    values.weightKg,
    values.reps,
    values.rir,
    nowIso(),
    id,
  ]);
}

export async function setSetDone(db: SQLiteDatabase, id: string, done: boolean): Promise<void> {
  const now = nowIso();
  await db.runAsync('UPDATE session_sets SET completed_at = ?, updated_at = ? WHERE id = ?', [done ? now : null, now, id]);
}

/** Appends a set to an exercise, copying the numbers of its last set. */
export async function addSet(db: SQLiteDatabase, sessionId: string, last: SessionSet): Promise<void> {
  const now = nowIso();
  await db.runAsync(
    `INSERT INTO session_sets (id, session_id, exercise_id, exercise_name, exercise_position, rest_seconds, set_number, weight_kg, reps, rir, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [newId(), sessionId, last.exerciseId, last.exerciseName, last.exercisePosition, last.restSeconds, last.setNumber + 1, last.weightKg, last.reps, last.rir, now, now],
  );
}

export async function finishSession(db: SQLiteDatabase, id: string): Promise<void> {
  const now = nowIso();
  await db.runAsync("UPDATE workout_sessions SET status = 'completed', completed_at = ?, updated_at = ? WHERE id = ?", [now, now, id]);
}

export async function discardSession(db: SQLiteDatabase, id: string): Promise<void> {
  const now = nowIso();
  await db.withTransactionAsync(async () => {
    await db.runAsync('UPDATE session_sets SET deleted_at = ?, updated_at = ? WHERE session_id = ?', [now, now, id]);
    await db.runAsync('UPDATE workout_sessions SET deleted_at = ?, updated_at = ? WHERE id = ?', [now, now, id]);
  });
}

/** Best completed set of each exercise in every finished session other than `sessionId`. */
export async function previousBests(db: SQLiteDatabase, sessionId: string, exerciseIds: readonly string[]): Promise<Record<string, BestSet | null>> {
  const out: Record<string, BestSet | null> = {};
  for (const exerciseId of exerciseIds) {
    out[exerciseId] = await db.getFirstAsync<BestSet>(
      `SELECT s.weight_kg AS weightKg, s.reps AS reps FROM session_sets s JOIN workout_sessions w ON w.id = s.session_id
       WHERE s.exercise_id = ? AND s.session_id != ? AND s.deleted_at IS NULL AND s.completed_at IS NOT NULL
         AND s.weight_kg IS NOT NULL AND s.reps IS NOT NULL AND w.status = 'completed' AND w.deleted_at IS NULL
       ORDER BY s.weight_kg DESC, s.reps DESC LIMIT 1`,
      [exerciseId, sessionId],
    );
  }
  return out;
}

export async function listHistory(db: SQLiteDatabase, limit = 200): Promise<SessionHeader[]> {
  return db.getAllAsync<SessionHeader>(
    `SELECT ${SESSION_COLUMNS} FROM workout_sessions WHERE status = 'completed' AND deleted_at IS NULL
     ORDER BY local_date DESC, completed_at DESC LIMIT ?`,
    [limit],
  );
}

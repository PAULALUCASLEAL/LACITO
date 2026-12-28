import type { SQLiteDatabase } from 'expo-sqlite';

import type { LocalDate } from '@/core/dates';
import { newId, nowIso } from '@/core/ids';
import type { Task } from '../domain/tasks';

const COLUMNS = `id, parent_id AS parentId, title, notes, local_date AS localDate, position, completed_at AS completedAt`;

/** Tasks of one day together with their subtasks. */
export async function listTasksOn(db: SQLiteDatabase, date: LocalDate): Promise<Task[]> {
  return db.getAllAsync<Task>(
    `SELECT ${COLUMNS} FROM tasks WHERE deleted_at IS NULL AND (local_date = ?
       OR parent_id IN (SELECT id FROM tasks WHERE local_date = ? AND deleted_at IS NULL))
     ORDER BY position, created_at`,
    [date, date],
  );
}

export async function getTaskWithSubtasks(db: SQLiteDatabase, id: string): Promise<{ task: Task | null; subtasks: Task[] }> {
  const task = await db.getFirstAsync<Task>(`SELECT ${COLUMNS} FROM tasks WHERE id = ? AND deleted_at IS NULL`, [id]);
  const subtasks = await db.getAllAsync<Task>(
    `SELECT ${COLUMNS} FROM tasks WHERE parent_id = ? AND deleted_at IS NULL ORDER BY position, created_at`,
    [id],
  );
  return { task, subtasks };
}

export async function addTask(
  db: SQLiteDatabase,
  input: { title: string; localDate: LocalDate | null; parentId: string | null },
): Promise<void> {
  const now = nowIso();
  const row = await db.getFirstAsync<{ next: number }>(
    'SELECT COALESCE(MAX(position), 0) + 1 AS next FROM tasks WHERE deleted_at IS NULL AND parent_id IS ?',
    [input.parentId],
  );
  await db.runAsync(
    'INSERT INTO tasks (id, parent_id, title, local_date, position, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [newId(), input.parentId, input.title, input.localDate, row?.next ?? 1, now, now],
  );
}

export async function setTaskDone(db: SQLiteDatabase, id: string, done: boolean): Promise<void> {
  const now = nowIso();
  await db.runAsync('UPDATE tasks SET completed_at = ?, updated_at = ? WHERE id = ?', [done ? now : null, now, id]);
}

export async function updateTask(db: SQLiteDatabase, id: string, patch: { title?: string; notes?: string }): Promise<void> {
  const now = nowIso();
  if (patch.title !== undefined) await db.runAsync('UPDATE tasks SET title = ?, updated_at = ? WHERE id = ?', [patch.title, now, id]);
  if (patch.notes !== undefined) await db.runAsync('UPDATE tasks SET notes = ?, updated_at = ? WHERE id = ?', [patch.notes, now, id]);
}

/** Soft-deletes a task and its subtasks. */
export async function deleteTask(db: SQLiteDatabase, id: string): Promise<void> {
  const now = nowIso();
  await db.runAsync('UPDATE tasks SET deleted_at = ?, updated_at = ? WHERE id = ? OR parent_id = ?', [now, now, id, id]);
}

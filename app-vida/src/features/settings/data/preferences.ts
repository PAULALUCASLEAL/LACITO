import type { SQLiteDatabase } from 'expo-sqlite';

import { newId, nowIso } from '@/core/ids';

export async function getPreference(db: SQLiteDatabase, key: string): Promise<string | null> {
  const row = await db.getFirstAsync<{ value_json: string }>(
    'SELECT value_json FROM user_preferences WHERE key = ? AND deleted_at IS NULL',
    [key],
  );
  if (!row) return null;
  try {
    const value: unknown = JSON.parse(row.value_json);
    return typeof value === 'string' ? value : null;
  } catch {
    return null;
  }
}

export async function setPreference(db: SQLiteDatabase, key: string, value: string): Promise<void> {
  const now = nowIso();
  await db.runAsync(
    `INSERT INTO user_preferences (id, key, value_json, created_at, updated_at) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT (user_id, key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at, deleted_at = NULL`,
    [newId(), key, JSON.stringify(value), now, now],
  );
}

import type { SQLiteDatabase } from 'expo-sqlite';

/**
 * Versioned, append-only migrations. Never edit one that has shipped: add a new entry.
 * Every syncable table carries id, user_id, created_at, updated_at, deleted_at.
 * `user_id` is 'local' until the account exists (auth arrives with sync).
 */
export const MIGRATIONS: readonly string[] = [
  `
  CREATE TABLE user_preferences (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL DEFAULT 'local',
    key TEXT NOT NULL,
    value_json TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    deleted_at TEXT
  );
  CREATE UNIQUE INDEX user_preferences_key ON user_preferences (user_id, key);

  CREATE TABLE workout_templates (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL DEFAULT 'local',
    name TEXT NOT NULL,
    estimated_minutes INTEGER,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    deleted_at TEXT
  );

  CREATE TABLE weekly_plan_entries (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL DEFAULT 'local',
    weekday INTEGER NOT NULL CHECK (weekday BETWEEN 1 AND 7),
    template_id TEXT NOT NULL REFERENCES workout_templates (id),
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    deleted_at TEXT
  );
  CREATE INDEX weekly_plan_entries_weekday ON weekly_plan_entries (user_id, weekday);

  CREATE TABLE workout_sessions (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL DEFAULT 'local',
    template_id TEXT REFERENCES workout_templates (id),
    template_name TEXT NOT NULL,
    local_date TEXT NOT NULL,
    timezone TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('completed')),
    completed_at TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    deleted_at TEXT
  );
  CREATE INDEX workout_sessions_date ON workout_sessions (user_id, local_date);
  `,
  `
  CREATE TABLE tasks (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL DEFAULT 'local',
    parent_id TEXT REFERENCES tasks (id),
    title TEXT NOT NULL,
    notes TEXT NOT NULL DEFAULT '',
    local_date TEXT,
    position INTEGER NOT NULL DEFAULT 0,
    completed_at TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    deleted_at TEXT
  );
  CREATE INDEX tasks_date ON tasks (user_id, local_date);
  CREATE INDEX tasks_parent ON tasks (parent_id);

  CREATE TABLE event_types (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL DEFAULT 'local',
    key TEXT NOT NULL,
    name TEXT NOT NULL,
    letter TEXT NOT NULL,
    color TEXT NOT NULL,
    fields_json TEXT NOT NULL,
    position INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    deleted_at TEXT
  );
  CREATE UNIQUE INDEX event_types_key ON event_types (user_id, key);

  CREATE TABLE calendar_events (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL DEFAULT 'local',
    type_id TEXT NOT NULL REFERENCES event_types (id),
    local_date TEXT NOT NULL,
    end_date TEXT,
    start_time TEXT,
    end_time TEXT,
    all_day INTEGER NOT NULL DEFAULT 0,
    timezone TEXT NOT NULL,
    details_json TEXT NOT NULL DEFAULT '{}',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    deleted_at TEXT
  );
  CREATE INDEX calendar_events_date ON calendar_events (user_id, local_date);
  `,
  `
  CREATE TABLE exercises (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL DEFAULT 'local',
    name TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    deleted_at TEXT
  );

  CREATE TABLE workout_template_exercises (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL DEFAULT 'local',
    template_id TEXT NOT NULL REFERENCES workout_templates (id),
    exercise_id TEXT NOT NULL REFERENCES exercises (id),
    position INTEGER NOT NULL,
    target_sets INTEGER NOT NULL DEFAULT 3 CHECK (target_sets BETWEEN 1 AND 20),
    rest_seconds INTEGER NOT NULL DEFAULT 120,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    deleted_at TEXT
  );
  CREATE INDEX workout_template_exercises_template ON workout_template_exercises (template_id, position);

  -- Sessions can now be in progress, so the table is rebuilt with a wider status and a start time.
  CREATE TABLE workout_sessions_v2 (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL DEFAULT 'local',
    template_id TEXT REFERENCES workout_templates (id),
    template_name TEXT NOT NULL,
    local_date TEXT NOT NULL,
    timezone TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('in_progress', 'completed')),
    started_at TEXT,
    completed_at TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    deleted_at TEXT
  );
  INSERT INTO workout_sessions_v2 (id, user_id, template_id, template_name, local_date, timezone, status, completed_at, created_at, updated_at, deleted_at)
    SELECT id, user_id, template_id, template_name, local_date, timezone, status, completed_at, created_at, updated_at, deleted_at FROM workout_sessions;
  DROP TABLE workout_sessions;
  ALTER TABLE workout_sessions_v2 RENAME TO workout_sessions;
  CREATE INDEX workout_sessions_date ON workout_sessions (user_id, local_date);

  CREATE TABLE session_sets (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL DEFAULT 'local',
    session_id TEXT NOT NULL REFERENCES workout_sessions (id),
    exercise_id TEXT NOT NULL REFERENCES exercises (id),
    exercise_name TEXT NOT NULL,
    exercise_position INTEGER NOT NULL,
    rest_seconds INTEGER NOT NULL DEFAULT 120,
    set_number INTEGER NOT NULL,
    weight_kg REAL,
    reps INTEGER,
    rir INTEGER,
    completed_at TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    deleted_at TEXT
  );
  CREATE INDEX session_sets_session ON session_sets (session_id, exercise_position, set_number);
  CREATE INDEX session_sets_exercise ON session_sets (exercise_id);
  `,
];

export async function migrate(db: SQLiteDatabase): Promise<void> {
  await db.execAsync('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');
  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  let version = row?.user_version ?? 0;
  while (version < MIGRATIONS.length) {
    const sql = MIGRATIONS[version];
    if (!sql) break;
    await db.withTransactionAsync(async () => {
      await db.execAsync(sql);
    });
    version += 1;
    await db.execAsync(`PRAGMA user_version = ${version}`);
  }
}

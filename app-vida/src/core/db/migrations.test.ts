import { MIGRATIONS } from './migrations';

// node:sqlite ships with Node 22+; the app itself uses expo-sqlite with the same SQL.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { DatabaseSync } = require('node:sqlite') as { DatabaseSync: new (path: string) => { exec(sql: string): void; prepare(sql: string): { all(...p: unknown[]): unknown[]; run(...p: unknown[]): unknown } } };

describe('migrations', () => {
  it('apply in order on an empty database', () => {
    const db = new DatabaseSync(':memory:');
    db.exec('PRAGMA foreign_keys = ON');
    for (const sql of MIGRATIONS) db.exec(sql);
    const tables = (db.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all() as { name: string }[]).map((t) => t.name);
    expect(tables).toEqual(expect.arrayContaining(['tasks', 'calendar_events', 'exercises', 'session_sets', 'workout_sessions']));
    expect(tables).not.toContain('workout_sessions_v2');
  });

  it('keep quick-tick sessions when the sessions table is rebuilt', () => {
    const db = new DatabaseSync(':memory:');
    db.exec('PRAGMA foreign_keys = ON');
    db.exec(MIGRATIONS[0]!);
    db.exec(MIGRATIONS[1]!);
    db.exec(`INSERT INTO workout_templates (id, name, created_at, updated_at) VALUES ('t1', 'Glúteo', 'x', 'x')`);
    db.exec(`INSERT INTO workout_sessions (id, template_id, template_name, local_date, timezone, status, completed_at, created_at, updated_at)
             VALUES ('s1', 't1', 'Glúteo', '2027-01-04', 'Europe/Madrid', 'completed', '2027-01-04T18:00:00Z', 'x', 'x')`);
    db.exec(MIGRATIONS[2]!);
    const rows = db.prepare('SELECT id, template_name AS name, status, started_at AS startedAt FROM workout_sessions').all();
    expect(rows).toEqual([expect.objectContaining({ id: 's1', name: 'Glúteo', status: 'completed', startedAt: null })]);
    db.exec(`INSERT INTO workout_sessions (id, template_id, template_name, local_date, timezone, status, started_at, created_at, updated_at)
             VALUES ('s2', 't1', 'Glúteo', '2027-01-05', 'Europe/Madrid', 'in_progress', 'x', 'x', 'x')`);
  });
});

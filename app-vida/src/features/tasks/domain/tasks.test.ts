import { cleanTitle, progressLabel, withProgress, type Task } from './tasks';

const t = (o: Partial<Task> & { id: string }): Task => ({
  parentId: null, title: o.id, notes: '', localDate: '2027-01-04', position: 0, completedAt: null, ...o,
});

describe('withProgress', () => {
  it('counts subtasks and keeps only top-level tasks, in order', () => {
    const list = [
      t({ id: 'b', position: 2 }),
      t({ id: 'a', position: 1 }),
      t({ id: 'a1', parentId: 'a', completedAt: '2027-01-04T10:00:00Z' }),
      t({ id: 'a2', parentId: 'a' }),
    ];
    const out = withProgress(list);
    expect(out.map((x) => x.id)).toEqual(['a', 'b']);
    expect(progressLabel(out[0]!)).toBe('1 de 2');
    expect(progressLabel(out[1]!)).toBe('');
  });
});

describe('cleanTitle', () => {
  it('trims, collapses spaces and rejects empty titles', () => {
    expect(cleanTitle('  Estudiar   TFG ')).toBe('Estudiar TFG');
    expect(cleanTitle('   ')).toBeNull();
  });
});

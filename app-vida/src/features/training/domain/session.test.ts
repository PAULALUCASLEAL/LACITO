import { bestSet, formatBest, formatClock, groupByExercise, isRecord, parseCount, parseWeight, prefillSets, summarize, type SessionSet } from './session';

const set = (o: Partial<SessionSet> & { id: string }): SessionSet => ({
  exerciseId: 'hip', exerciseName: 'Hip thrust', exercisePosition: 1, restSeconds: 120, setNumber: 1,
  weightKg: 55, reps: 8, rir: 2, completedAt: '2027-01-04T18:10:00Z', ...o,
});

describe('prefillSets', () => {
  it('repeats last time and never raises the load', () => {
    const prev = [{ weightKg: 55, reps: 8, rir: 2 }, { weightKg: 55, reps: 7, rir: 1 }];
    expect(prefillSets(3, prev)).toEqual([prev[0], prev[1], prev[1]]);
  });
  it('leaves sets empty when there is no history', () => {
    expect(prefillSets(2, [])).toEqual([{ weightKg: null, reps: null, rir: null }, { weightKg: null, reps: null, rir: null }]);
  });
});

describe('bestSet and isRecord', () => {
  it('ignores sets that were not completed or have no numbers', () => {
    const sets = [set({ id: 'a', weightKg: 80, completedAt: null }), set({ id: 'b', weightKg: null }), set({ id: 'c', weightKg: 55, reps: 8 })];
    expect(bestSet(sets)).toEqual({ weightKg: 55, reps: 8 });
    expect(bestSet([])).toBeNull();
  });
  it('breaks weight ties by reps', () => {
    expect(bestSet([set({ id: 'a', reps: 6 }), set({ id: 'b', reps: 9 })])).toEqual({ weightKg: 55, reps: 9 });
  });
  it('needs earlier history to call something a record', () => {
    expect(isRecord({ weightKg: 60, reps: 6 }, null)).toBe(false);
    expect(isRecord({ weightKg: 60, reps: 6 }, { weightKg: 57.5, reps: 8 })).toBe(true);
    expect(isRecord({ weightKg: 60, reps: 7 }, { weightKg: 60, reps: 6 })).toBe(true);
    expect(isRecord({ weightKg: 60, reps: 6 }, { weightKg: 60, reps: 6 })).toBe(false);
  });
});

describe('summarize', () => {
  const sets = [
    set({ id: 'a1', setNumber: 1, weightKg: 60, reps: 6 }),
    set({ id: 'a2', setNumber: 2, completedAt: null }),
    set({ id: 'b1', exerciseId: 'rdl', exerciseName: 'Rumano', exercisePosition: 2, weightKg: 60, reps: 12 }),
  ];
  it('counts sets, minutes and records per exercise', () => {
    const s = summarize(sets, '2027-01-04T18:00:00Z', '2027-01-04T18:58:20Z', { hip: { weightKg: 55, reps: 8 }, rdl: { weightKg: 60, reps: 12 } });
    expect(s.minutes).toBe(58);
    expect(s.doneSets).toBe(2);
    expect(s.totalSets).toBe(3);
    expect(s.records).toBe(1);
    expect(s.exercises.map((e) => [e.name, e.record])).toEqual([['Hip thrust', true], ['Rumano', false]]);
  });
  it('has no duration for a quick tick', () => {
    expect(summarize([], null, '2027-01-04T18:58:20Z', {}).minutes).toBeNull();
  });
  it('groups in workout order', () => {
    expect(groupByExercise([sets[2]!, sets[1]!, sets[0]!]).map((b) => b.sets.map((x) => x.id))).toEqual([['a1', 'a2'], ['b1']]);
  });
});

describe('formatting and parsing', () => {
  it('formats clocks and best sets', () => {
    expect(formatClock(102)).toBe('1:42');
    expect(formatClock(3723)).toBe('1:02:03');
    expect(formatClock(-5)).toBe('0:00');
    expect(formatBest({ weightKg: 57.5, reps: 8 })).toBe('57,5 × 8');
  });
  it('parses weights with comma or dot', () => {
    expect(parseWeight('57,5')).toBe(57.5);
    expect(parseWeight('60')).toBe(60);
    expect(parseWeight('')).toBeNull();
    expect(parseWeight('-5')).toBeNull();
    expect(parseWeight('abc')).toBeNull();
  });
  it('parses bounded counts', () => {
    expect(parseCount('8', 100)).toBe(8);
    expect(parseCount('101', 100)).toBeNull();
    expect(parseCount('2.5', 10)).toBeNull();
  });
});

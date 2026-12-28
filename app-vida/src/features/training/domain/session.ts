export type SessionSet = {
  id: string;
  exerciseId: string;
  exerciseName: string;
  exercisePosition: number;
  restSeconds: number;
  setNumber: number;
  weightKg: number | null;
  reps: number | null;
  rir: number | null;
  completedAt: string | null;
};

export type SetValues = { weightKg: number | null; reps: number | null; rir: number | null };
export type BestSet = { weightKg: number; reps: number };

export type ExerciseBlock = { exerciseId: string; name: string; position: number; restSeconds: number; sets: SessionSet[] };

/** Groups a session's sets into exercises, in workout order. */
export function groupByExercise(sets: readonly SessionSet[]): ExerciseBlock[] {
  const blocks = new Map<number, ExerciseBlock>();
  for (const set of [...sets].sort((a, b) => a.exercisePosition - b.exercisePosition || a.setNumber - b.setNumber)) {
    let block = blocks.get(set.exercisePosition);
    if (!block) {
      block = { exerciseId: set.exerciseId, name: set.exerciseName, position: set.exercisePosition, restSeconds: set.restSeconds, sets: [] };
      blocks.set(set.exercisePosition, block);
    }
    block.sets.push(set);
  }
  return [...blocks.values()];
}

/**
 * Starting values for a new session: the same numbers as last time, never more.
 * Loads are only ever raised by the person.
 */
export function prefillSets(targetSets: number, previous: readonly SetValues[]): SetValues[] {
  const out: SetValues[] = [];
  for (let i = 0; i < targetSets; i += 1) {
    const prev = previous[i] ?? previous[previous.length - 1];
    out.push(prev ? { weightKg: prev.weightKg, reps: prev.reps, rir: prev.rir } : { weightKg: null, reps: null, rir: null });
  }
  return out;
}

/** Heaviest completed set; ties go to more reps. Sets without weight and reps do not count. */
export function bestSet(sets: readonly Pick<SessionSet, 'weightKg' | 'reps' | 'completedAt'>[]): BestSet | null {
  let best: BestSet | null = null;
  for (const s of sets) {
    if (s.completedAt === null || s.weightKg === null || s.reps === null) continue;
    if (!best || s.weightKg > best.weightKg || (s.weightKg === best.weightKg && s.reps > best.reps)) {
      best = { weightKg: s.weightKg, reps: s.reps };
    }
  }
  return best;
}

/** A record needs earlier history to beat: the first time an exercise is done is not a record. */
export function isRecord(current: BestSet | null, previousBest: BestSet | null): boolean {
  if (!current || !previousBest) return false;
  return current.weightKg > previousBest.weightKg || (current.weightKg === previousBest.weightKg && current.reps > previousBest.reps);
}

export type ExerciseSummary = { exerciseId: string; name: string; doneSets: number; totalSets: number; best: BestSet | null; record: boolean };
export type SessionSummary = { minutes: number | null; doneSets: number; totalSets: number; records: number; exercises: ExerciseSummary[] };

export function summarize(
  sets: readonly SessionSet[],
  startedAt: string | null,
  completedAt: string | null,
  previousBest: Readonly<Record<string, BestSet | null>>,
): SessionSummary {
  const exercises = groupByExercise(sets).map((b): ExerciseSummary => {
    const best = bestSet(b.sets);
    return {
      exerciseId: b.exerciseId,
      name: b.name,
      doneSets: b.sets.filter((s) => s.completedAt !== null).length,
      totalSets: b.sets.length,
      best,
      record: isRecord(best, previousBest[b.exerciseId] ?? null),
    };
  });
  const minutes =
    startedAt && completedAt ? Math.max(0, Math.round((Date.parse(completedAt) - Date.parse(startedAt)) / 60000)) : null;
  return {
    minutes,
    doneSets: exercises.reduce((n, e) => n + e.doneSets, 0),
    totalSets: exercises.reduce((n, e) => n + e.totalSets, 0),
    records: exercises.filter((e) => e.record).length,
    exercises,
  };
}

export function formatKg(kg: number): string {
  return String(Math.round(kg * 100) / 100).replace('.', ',');
}

export function formatBest(best: BestSet | null): string {
  return best ? `${formatKg(best.weightKg)} × ${best.reps}` : '';
}

/** `1:42`, `12:05`, `1:02:03`. */
export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, '0');
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
}

/** Accepts `57,5` or `57.5`; null for empty, negative or absurd values. */
export function parseWeight(text: string): number | null {
  const t = text.trim().replace(',', '.');
  if (!/^\d{1,4}(\.\d{1,2})?$/.test(t)) return null;
  const n = Number(t);
  return n <= 1000 ? n : null;
}

export function parseCount(text: string, max: number): number | null {
  const t = text.trim();
  if (!/^\d{1,3}$/.test(t)) return null;
  const n = Number(t);
  return n <= max ? n : null;
}

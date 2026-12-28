import { addDays, type LocalDate } from '@/core/dates';

export type PlanEntry = { id: string; weekday: number; templateId: string; name: string; minutes: number | null };
/** `logged` is true when the session was recorded set by set, false for a quick tick. */
export type CompletedSession = { id: string; templateId: string | null; localDate: LocalDate; logged?: boolean };

export type WeekItem = {
  entryId: string;
  templateId: string;
  name: string;
  minutes: number | null;
  /** Id of the session that completed it, if any. Planned and performed stay separate. */
  sessionId: string | null;
  logged: boolean;
};

export type WeekDay = { date: LocalDate; weekday: number; items: WeekItem[] };
export type TrainingWeek = { days: WeekDay[]; planned: number; done: number };

export const WEEKDAY_SHORT = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'] as const;

/** Builds the Monday–Sunday view of what is planned and what was actually done. */
export function buildTrainingWeek(
  monday: LocalDate,
  plan: readonly PlanEntry[],
  sessions: readonly CompletedSession[],
): TrainingWeek {
  const days: WeekDay[] = [];
  let planned = 0;
  let done = 0;
  for (let weekday = 1; weekday <= 7; weekday += 1) {
    const date = addDays(monday, weekday - 1);
    const used = new Set<string>();
    const items = plan
      .filter((p) => p.weekday === weekday)
      .map((p): WeekItem => {
        const session = sessions.find(
          (s) => s.localDate === date && s.templateId === p.templateId && !used.has(s.id),
        );
        if (session) used.add(session.id);
        planned += 1;
        if (session) done += 1;
        return { entryId: p.id, templateId: p.templateId, name: p.name, minutes: p.minutes, sessionId: session?.id ?? null, logged: !!session?.logged };
      });
    days.push({ date, weekday, items });
  }
  return { days, planned, done };
}

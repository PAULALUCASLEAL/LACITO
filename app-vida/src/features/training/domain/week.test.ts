import { addDays, formatWeekRange, isoWeekday, mondayOf } from '@/core/dates';
import { buildTrainingWeek, type CompletedSession, type PlanEntry } from './week';

const plan: PlanEntry[] = [
  { id: 'p1', weekday: 1, templateId: 'glute', name: 'Glúteo + femoral', minutes: 60 },
  { id: 'p2', weekday: 2, templateId: 'upper', name: 'Upper body A', minutes: 55 },
  { id: 'p3', weekday: 5, templateId: 'glute', name: 'Glúteo + femoral', minutes: 60 },
];

describe('dates', () => {
  it('finds the Monday of any day, including Sunday', () => {
    expect(mondayOf('2027-01-04')).toBe('2027-01-04');
    expect(mondayOf('2027-01-10')).toBe('2027-01-04');
    expect(mondayOf('2027-01-01')).toBe('2026-12-28');
    expect(isoWeekday('2027-01-10')).toBe(7);
  });

  it('adds days across month and year boundaries', () => {
    expect(addDays('2026-12-28', 6)).toBe('2027-01-03');
    expect(addDays('2027-03-01', -1)).toBe('2027-02-28');
  });

  it('formats week ranges', () => {
    expect(formatWeekRange('2027-01-04')).toBe('4–10 ene');
    expect(formatWeekRange('2026-12-28')).toBe('28 dic–3 ene');
  });
});

describe('buildTrainingWeek', () => {
  it('returns seven days, with rest days empty', () => {
    const week = buildTrainingWeek('2027-01-04', plan, []);
    expect(week.days).toHaveLength(7);
    expect(week.days[3]?.items).toEqual([]);
    expect(week.planned).toBe(3);
    expect(week.done).toBe(0);
  });

  it('marks an entry done only by a session on that same day', () => {
    const sessions: CompletedSession[] = [{ id: 's1', templateId: 'glute', localDate: '2027-01-04' }];
    const week = buildTrainingWeek('2027-01-04', plan, sessions);
    expect(week.days[0]?.items[0]?.sessionId).toBe('s1');
    expect(week.days[4]?.items[0]?.sessionId).toBeNull();
    expect(week.done).toBe(1);
  });

  it('ignores sessions from other weeks or other workouts', () => {
    const sessions: CompletedSession[] = [
      { id: 's0', templateId: 'glute', localDate: '2026-12-28' },
      { id: 's2', templateId: 'swim', localDate: '2027-01-05' },
    ];
    expect(buildTrainingWeek('2027-01-04', plan, sessions).done).toBe(0);
  });

  it('does not let one session tick two entries of the same workout on one day', () => {
    const twice: PlanEntry[] = [
      { id: 'a', weekday: 1, templateId: 'glute', name: 'G', minutes: null },
      { id: 'b', weekday: 1, templateId: 'glute', name: 'G', minutes: null },
    ];
    const week = buildTrainingWeek('2027-01-04', twice, [{ id: 's1', templateId: 'glute', localDate: '2027-01-04' }]);
    expect(week.done).toBe(1);
  });
});

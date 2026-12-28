import { useCallback, useEffect, useState } from 'react';
import { useSQLiteContext } from 'expo-sqlite';
import { useFocusEffect } from 'expo-router';

import { mondayOf, toLocalDate, type LocalDate } from '@/core/dates';
import { buildTrainingWeek, type TrainingWeek, type WeekItem } from '../domain/week';
import { completeWorkout, listPlan, listSessionsOfWeek, undoCompletedWorkout } from './trainingRepo';

export function useTrainingWeek() {
  const db = useSQLiteContext();
  const [today, setToday] = useState<LocalDate>(() => toLocalDate(new Date()));
  const [week, setWeek] = useState<TrainingWeek | null>(null);
  const monday = mondayOf(today);

  const reload = useCallback(async () => {
    const now = toLocalDate(new Date());
    setToday(now);
    const start = mondayOf(now);
    const [plan, sessions] = await Promise.all([listPlan(db), listSessionsOfWeek(db, start)]);
    setWeek(buildTrainingWeek(start, plan, sessions));
  }, [db]);

  useEffect(() => {
    void reload();
  }, [reload]);
  useFocusEffect(
    useCallback(() => {
      void reload();
    }, [reload]),
  );

  const toggle = useCallback(
    async (date: LocalDate, item: WeekItem) => {
      if (item.sessionId) await undoCompletedWorkout(db, item.sessionId);
      else await completeWorkout(db, { templateId: item.templateId, name: item.name, localDate: date });
      await reload();
    },
    [db, reload],
  );

  return { week, monday, today, toggle, reload };
}

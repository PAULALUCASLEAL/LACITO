import { useCallback, useEffect, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';

import type { LocalDate } from '@/core/dates';
import type { CalendarEvent, EventType } from '../domain/events';
import { listEventsBetween, listEventTypes } from './agendaRepo';

/** Events in [from, to] plus the account's event types, refreshed whenever the screen regains focus. */
export function useAgenda(from: LocalDate, to: LocalDate) {
  const db = useSQLiteContext();
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [types, setTypes] = useState<EventType[]>([]);

  const reload = useCallback(async () => {
    const [e, t] = await Promise.all([listEventsBetween(db, from, to), listEventTypes(db)]);
    setEvents(e);
    setTypes(t);
  }, [db, from, to]);

  useEffect(() => {
    void reload();
  }, [reload]);
  useFocusEffect(
    useCallback(() => {
      void reload();
    }, [reload]),
  );

  const typeOf = useCallback((e: CalendarEvent) => types.find((t) => t.id === e.typeId), [types]);
  return { events, types, typeOf, reload };
}

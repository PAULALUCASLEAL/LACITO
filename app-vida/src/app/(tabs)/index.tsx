import { useCallback, useEffect, useState } from 'react';
import { useFocusEffect, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';

import { formatLongDate } from '@/core/dates';
import { useAgenda } from '@/features/agenda/data/useAgenda';
import { eventsOn } from '@/features/agenda/domain/events';
import { EventRow } from '@/features/agenda/ui/EventRow';
import { addTask, listTasksOn, setTaskDone } from '@/features/tasks/data/tasksRepo';
import { cleanTitle, progressLabel, withProgress, type TaskWithProgress } from '@/features/tasks/domain/tasks';
import { useTrainingWeek } from '@/features/training/data/useTrainingWeek';
import { Check, InlineAdd, Row, Screen, Section, Title } from '@/ui/components';

export default function TodayScreen() {
  const db = useSQLiteContext();
  const router = useRouter();
  const { week, today, toggle } = useTrainingWeek();
  const { events, typeOf } = useAgenda(today, today);
  const [tasks, setTasks] = useState<TaskWithProgress[]>([]);

  const reload = useCallback(async () => {
    setTasks(withProgress(await listTasksOn(db, today)));
  }, [db, today]);
  useEffect(() => {
    void reload();
  }, [reload]);
  useFocusEffect(
    useCallback(() => {
      void reload();
    }, [reload]),
  );

  const workouts = week?.days.find((d) => d.date === today)?.items ?? [];
  const todayEvents = eventsOn(events, today);

  return (
    <Screen>
      <Title caption={formatLongDate(today)}>Hoy</Title>
      <Section>Tareas</Section>
      {tasks.map((task) => {
        const done = task.completedAt !== null;
        return (
          <Row
            key={task.id}
            lead={<Check checked={done} />}
            leadChecked={done}
            leadLabel={`Hecha: ${task.title}`}
            onLeadPress={() => void setTaskDone(db, task.id, !done).then(reload)}
            title={task.title}
            muted={done}
            right={progressLabel(task)}
            chevron
            onPress={() => router.push({ pathname: '/tarea/[id]', params: { id: task.id } })}
            accessibilityLabel={`Abrir ${task.title}`}
          />
        );
      })}
      <InlineAdd
        placeholder="Nueva tarea"
        onSubmit={(text) => {
          const title = cleanTitle(text);
          if (title) void addTask(db, { title, localDate: today, parentId: null }).then(reload);
        }}
      />
      {todayEvents.length > 0 ? <Section>Agenda</Section> : null}
      {todayEvents.map((e) => (
        <EventRow key={e.id} event={e} type={typeOf(e)} onPress={() => router.push({ pathname: '/evento-nuevo', params: { id: e.id } })} />
      ))}
      {workouts.length > 0 ? <Section>Entreno</Section> : null}
      {workouts.map((item) => (
        <Row
          key={item.entryId}
          lead={<Check checked={!!item.sessionId} />}
          title={item.name}
          muted={!!item.sessionId}
          right={item.minutes ? `${item.minutes} min` : undefined}
          onPress={() => void toggle(today, item)}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: !!item.sessionId }}
        />
      ))}
    </Screen>
  );
}

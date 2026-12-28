import { Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';

import { formatWeekRange } from '@/core/dates';
import { removePlanEntry } from '@/features/training/data/trainingRepo';
import { useTrainingWeek } from '@/features/training/data/useTrainingWeek';
import { WEEKDAY_SHORT } from '@/features/training/domain/week';
import { Check, PrimaryButton, Row, Screen, Section, Title } from '@/ui/components';

export default function TrainingScreen() {
  const router = useRouter();
  const db = useSQLiteContext();
  const { week, monday, today, toggle, reload } = useTrainingWeek();
  const caption = week ? `${formatWeekRange(monday)} · ${week.done} de ${week.planned}` : formatWeekRange(monday);

  const confirmRemove = (entryId: string, name: string) => {
    Alert.alert('Quitar de la semana', name, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Quitar', style: 'destructive', onPress: () => void removePlanEntry(db, entryId).then(reload) },
    ]);
  };

  return (
    <Screen footer={<PrimaryButton label="Añadir entreno" onPress={() => router.push('/entreno-nuevo')} />}>
      <Title caption={caption}>Entreno</Title>
      {week?.days.map((day) => {
        const label = WEEKDAY_SHORT[day.weekday - 1];
        if (day.items.length === 0) {
          return <Row key={day.date} lead={<Check checked={false} hidden />} label={label} title="Descanso" muted />;
        }
        return day.items.map((item, i) => (
          <Row
            key={item.entryId}
            lead={<Check checked={!!item.sessionId} />}
            label={i === 0 ? label : ' '}
            title={item.name}
            bold={day.date === today && !item.sessionId}
            muted={!!item.sessionId}
            right={item.minutes ? `${item.minutes} min` : undefined}
            leadChecked={!!item.sessionId}
            leadLabel={`Hecho: ${label}, ${item.name}`}
            onLeadPress={() => {
              // A session recorded set by set is opened, not silently undone.
              if (item.sessionId && item.logged) router.push({ pathname: '/resumen/[id]', params: { id: item.sessionId } });
              else void toggle(day.date, item);
            }}
            chevron
            onPress={() => router.push({ pathname: '/rutina/[id]', params: { id: item.templateId, date: day.date } })}
            onLongPress={() => confirmRemove(item.entryId, item.name)}
            accessibilityLabel={`Abrir ${label}, ${item.name}`}
          />
        ));
      })}
      <Section>Progreso</Section>
      <Row title="Historial" chevron onPress={() => router.push('/historial')} />
    </Screen>
  );
}

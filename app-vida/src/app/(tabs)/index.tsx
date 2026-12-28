import { formatLongDate } from '@/core/dates';
import { useTrainingWeek } from '@/features/training/data/useTrainingWeek';
import { Check, Empty, Row, Screen, Section, Title } from '@/ui/components';

export default function TodayScreen() {
  const { week, today, toggle } = useTrainingWeek();
  const items = week?.days.find((d) => d.date === today)?.items ?? [];
  return (
    <Screen>
      <Title caption={formatLongDate(today)}>Hoy</Title>
      <Section>Entreno</Section>
      {items.length === 0 ? <Empty>Sin entreno hoy</Empty> : null}
      {items.map((item) => (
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

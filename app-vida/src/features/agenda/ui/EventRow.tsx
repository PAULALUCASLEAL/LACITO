import { StyleSheet, Text, View } from 'react-native';

import { Row } from '@/ui/components';
import { eventTimeLabel, eventTitle, type CalendarEvent, type EventType } from '../domain/events';

export function TypeBadge({ type, size = 26 }: { type: EventType | undefined; size?: number }) {
  return (
    <View style={[styles.badge, { width: size, height: size, borderRadius: size / 2, backgroundColor: type?.color ?? '#D6D6DB' }]}>
      <Text style={{ fontSize: size * 0.42, fontWeight: '700', color: '#1C1C1E' }}>{type?.letter ?? '·'}</Text>
    </View>
  );
}

export function EventRow({ event, type, onPress, onLongPress }: { event: CalendarEvent; type: EventType | undefined; onPress?: () => void; onLongPress?: () => void }) {
  return (
    <Row
      lead={<TypeBadge type={type} />}
      title={eventTitle(event, type)}
      right={eventTimeLabel(event)}
      onPress={onPress ?? (onLongPress ? () => {} : undefined)}
      chevron={!!onPress}
      onLongPress={onLongPress}
      accessibilityLabel={`${type?.name ?? 'Evento'}, ${eventTitle(event, type)}`}
    />
  );
}

const styles = StyleSheet.create({ badge: { alignItems: 'center', justifyContent: 'center' } });

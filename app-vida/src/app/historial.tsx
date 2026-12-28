import { useCallback, useState } from 'react';
import { useFocusEffect, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';

import { formatShortDate } from '@/core/dates';
import { listHistory, type SessionHeader } from '@/features/training/data/sessionRepo';
import { BackButton, Empty, Row, Screen, Title } from '@/ui/components';

export default function HistoryScreen() {
  const db = useSQLiteContext();
  const router = useRouter();
  const [sessions, setSessions] = useState<SessionHeader[]>([]);

  useFocusEffect(
    useCallback(() => {
      void listHistory(db).then(setSessions);
    }, [db]),
  );

  return (
    <Screen>
      <BackButton />
      <Title caption={`${sessions.length} ${sessions.length === 1 ? 'entreno' : 'entrenos'}`}>Historial</Title>
      {sessions.length === 0 ? <Empty>Sin entrenos</Empty> : null}
      {sessions.map((s) => (
        <Row
          key={s.id}
          title={s.name}
          right={formatShortDate(s.localDate)}
          chevron
          onPress={() => router.push({ pathname: '/resumen/[id]', params: { id: s.id } })}
        />
      ))}
    </Screen>
  );
}

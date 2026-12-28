import { useEffect, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';

import { formatShortDate } from '@/core/dates';
import { getSession, previousBests, type SessionHeader } from '@/features/training/data/sessionRepo';
import { formatBest, summarize, type SessionSummary } from '@/features/training/domain/session';
import { BackButton, Empty, PrimaryButton, Row, Screen, Section, Title } from '@/ui/components';

export default function SummaryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const db = useSQLiteContext();
  const router = useRouter();
  const [header, setHeader] = useState<SessionHeader | null>(null);
  const [summary, setSummary] = useState<SessionSummary | null>(null);

  useEffect(() => {
    let alive = true;
    void (async () => {
      const { header: h, sets } = await getSession(db, id);
      const bests = await previousBests(db, id, [...new Set(sets.map((s) => s.exerciseId))]);
      if (!alive) return;
      setHeader(h);
      setSummary(h ? summarize(sets, h.startedAt, h.completedAt, bests) : null);
    })();
    return () => {
      alive = false;
    };
  }, [db, id]);

  if (!header || !summary) {
    return (
      <Screen>
        <BackButton />
      </Screen>
    );
  }

  const caption = [
    formatShortDate(header.localDate),
    summary.minutes !== null && summary.minutes >= 1 ? `${summary.minutes} min` : null,
    summary.totalSets > 0 ? `${summary.doneSets} de ${summary.totalSets} series` : null,
    summary.records > 0 ? `${summary.records} ${summary.records === 1 ? 'récord' : 'récords'}` : null,
  ].filter(Boolean).join(' · ');

  return (
    <Screen footer={<PrimaryButton label="Hecho" onPress={() => router.back()} />}>
      <BackButton />
      <Title caption={caption}>{header.name}</Title>
      <Section>Ejercicios</Section>
      {summary.exercises.length === 0 ? <Empty>Sin series registradas</Empty> : null}
      {summary.exercises.map((e) => (
        <Row
          key={e.exerciseId}
          title={e.name}
          right={[e.record ? 'Récord' : null, formatBest(e.best), `${e.doneSets} series`].filter(Boolean).join(' · ')}
        />
      ))}
    </Screen>
  );
}

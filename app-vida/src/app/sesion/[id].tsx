import { useCallback, useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';

import {
  addSet, discardSession, finishSession, getSession, previousBests, setSetDone, updateSet, type SessionHeader,
} from '@/features/training/data/sessionRepo';
import {
  formatBest, formatClock, formatKg, groupByExercise, parseCount, parseWeight, type BestSet, type SessionSet,
} from '@/features/training/domain/session';
import { BackButton, Check, PrimaryButton, Screen, Title } from '@/ui/components';
import { useTheme } from '@/ui/theme/ThemeProvider';
import { font, radius, space, touch } from '@/ui/theme/tokens';

type Draft = { kg: string; reps: string; rir: string };
const toDraft = (s: SessionSet): Draft => ({
  kg: s.weightKg === null ? '' : formatKg(s.weightKg),
  reps: s.reps === null ? '' : String(s.reps),
  rir: s.rir === null ? '' : String(s.rir),
});

export default function SessionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const db = useSQLiteContext();
  const router = useRouter();
  const { theme } = useTheme();
  const [header, setHeader] = useState<SessionHeader | null>(null);
  const [sets, setSets] = useState<SessionSet[]>([]);
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const [bests, setBests] = useState<Record<string, BestSet | null>>({});
  const [index, setIndex] = useState(0);
  const [restEndsAt, setRestEndsAt] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());

  const reload = useCallback(async () => {
    const data = await getSession(db, id);
    setHeader(data.header);
    setSets(data.sets);
    setDrafts((current) => {
      const next = { ...current };
      for (const s of data.sets) if (!next[s.id]) next[s.id] = toDraft(s);
      return next;
    });
    return data.sets;
  }, [db, id]);

  useEffect(() => {
    void reload().then(async (loaded) => {
      setBests(await previousBests(db, id, [...new Set(loaded.map((s) => s.exerciseId))]));
    });
  }, [db, id, reload]);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const blocks = groupByExercise(sets);
  const block = blocks[Math.min(index, Math.max(0, blocks.length - 1))];
  if (!header || !block) {
    return (
      <Screen>
        <BackButton />
      </Screen>
    );
  }

  const elapsed = header.startedAt ? (now - Date.parse(header.startedAt)) / 1000 : 0;
  const rest = restEndsAt !== null ? (restEndsAt - now) / 1000 : 0;
  const isLast = index >= blocks.length - 1;

  const edit = (set: SessionSet, field: keyof Draft, value: string) =>
    setDrafts((d) => ({ ...d, [set.id]: { ...(d[set.id] ?? toDraft(set)), [field]: value } }));
  const save = (set: SessionSet) => {
    const d = drafts[set.id] ?? toDraft(set);
    return updateSet(db, set.id, { weightKg: parseWeight(d.kg), reps: parseCount(d.reps, 200), rir: parseCount(d.rir, 10) });
  };
  const toggleDone = async (set: SessionSet) => {
    const done = set.completedAt === null;
    await save(set);
    await setSetDone(db, set.id, done);
    setRestEndsAt(done ? Date.now() + block.restSeconds * 1000 : null);
    await reload();
  };
  const next = async () => {
    setRestEndsAt(null);
    if (!isLast) {
      setIndex(index + 1);
      return;
    }
    await finishSession(db, id);
    router.replace({ pathname: '/resumen/[id]', params: { id } });
  };
  const discard = () =>
    Alert.alert('Descartar entrenamiento', header.name, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Descartar', style: 'destructive', onPress: () => void discardSession(db, id).then(() => router.back()) },
    ]);

  const best = bests[block.exerciseId] ?? null;
  const cell = [styles.input, { borderColor: theme.line, color: theme.ink }];
  const head = { color: theme.ink2, fontSize: font.small, textAlign: 'center' as const };

  return (
    <Screen
      footer={
        <>
          {rest > 0 ? (
            <View accessibilityLiveRegion="polite" style={[styles.rest, { backgroundColor: theme.accentSoft }]}>
              <Text style={{ color: theme.ink, fontSize: font.body, fontWeight: '600' }}>Descanso</Text>
              <Text style={{ color: theme.ink, fontSize: 24, fontWeight: '700', fontVariant: ['tabular-nums'] }}>{formatClock(rest)}</Text>
            </View>
          ) : null}
          <PrimaryButton label={isLast ? 'Terminar' : 'Siguiente ejercicio'} onPress={() => void next()} />
        </>
      }
    >
      <BackButton />
      <Title caption={`${index + 1} de ${blocks.length} · ${formatClock(elapsed)}`}>{block.name}</Title>
      <View style={styles.grid}>
        <Text style={[head, styles.n]}>#</Text>
        <Text style={[head, styles.col]}>kg</Text>
        <Text style={[head, styles.col]}>reps</Text>
        <Text style={[head, styles.col]}>RIR</Text>
        <Text style={[head, styles.doneHead]}>Hecho</Text>
      </View>
      {block.sets.map((set) => {
        const d = drafts[set.id] ?? toDraft(set);
        const done = set.completedAt !== null;
        return (
          <View key={set.id} style={[styles.grid, styles.line, { borderBottomColor: theme.line }]}>
            <Text style={[styles.n, { color: theme.ink, fontWeight: '600', fontSize: font.body }]}>{set.setNumber}</Text>
            <TextInput value={d.kg} onChangeText={(v) => edit(set, 'kg', v)} onBlur={() => void save(set)} keyboardType="decimal-pad" selectTextOnFocus accessibilityLabel={`Kilos, serie ${set.setNumber}`} style={[cell, styles.col]} />
            <TextInput value={d.reps} onChangeText={(v) => edit(set, 'reps', v)} onBlur={() => void save(set)} keyboardType="number-pad" selectTextOnFocus accessibilityLabel={`Repeticiones, serie ${set.setNumber}`} style={[cell, styles.col]} />
            <TextInput value={d.rir} onChangeText={(v) => edit(set, 'rir', v)} onBlur={() => void save(set)} keyboardType="number-pad" selectTextOnFocus accessibilityLabel={`RIR, serie ${set.setNumber}`} style={[cell, styles.col]} />
            <Pressable onPress={() => void toggleDone(set)} accessibilityRole="checkbox" accessibilityState={{ checked: done }} accessibilityLabel={`Serie ${set.setNumber} hecha`} style={styles.done}>
              <Check checked={done} />
            </Pressable>
          </View>
        );
      })}
      <View style={styles.links}>
        <Pressable
          onPress={() => {
            const last = block.sets[block.sets.length - 1];
            if (last) void addSet(db, id, last).then(reload);
          }}
          accessibilityRole="button"
          style={styles.link}
        >
          <Text style={{ color: theme.link, fontSize: font.body }}>+ Serie</Text>
        </Pressable>
        {index > 0 ? (
          <Pressable onPress={() => setIndex(index - 1)} accessibilityRole="button" style={styles.link}>
            <Text style={{ color: theme.link, fontSize: font.body }}>Anterior</Text>
          </Pressable>
        ) : null}
        <Pressable onPress={discard} accessibilityRole="button" style={styles.link}>
          <Text style={{ color: theme.ink2, fontSize: font.body }}>Descartar</Text>
        </Pressable>
      </View>
      {best ? <Text style={{ color: theme.ink2, fontSize: font.small, marginTop: space.md, fontVariant: ['tabular-nums'] }}>Récord · {formatBest(best)}</Text> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  line: { paddingVertical: 7, borderBottomWidth: 1 },
  n: { width: 22 },
  col: { flex: 1, minWidth: 0, width: 0 },
  doneHead: { width: 48 },
  done: { width: 48, minHeight: touch, alignItems: 'center', justifyContent: 'center', textAlign: 'center' },
  input: { minHeight: 40, borderWidth: 1, borderRadius: radius.sm + 1, textAlign: 'center', fontSize: font.body, fontWeight: '600', fontVariant: ['tabular-nums'], padding: 0 },
  links: { flexDirection: 'row', gap: space.xl, marginTop: space.sm },
  link: { minHeight: touch, justifyContent: 'center' },
  rest: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderRadius: radius.lg, paddingHorizontal: space.lg, paddingVertical: space.sm, marginBottom: space.sm },
});

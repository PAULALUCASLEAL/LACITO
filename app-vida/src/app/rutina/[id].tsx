import { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';

import { isValidLocalDate, toLocalDate } from '@/core/dates';
import {
  addTemplateExercise, findSessionInProgress, getTemplate, listTemplateExercises, removeTemplateExercise, setTargetSets, startSession,
  type Template, type TemplateExercise,
} from '@/features/training/data/sessionRepo';
import { cleanTitle } from '@/features/tasks/domain/tasks';
import { BackButton, InlineAdd, PrimaryButton, Screen, Section, Title } from '@/ui/components';
import { useTheme } from '@/ui/theme/ThemeProvider';
import { font, space, touch } from '@/ui/theme/tokens';

export default function RoutineScreen() {
  const { id, date } = useLocalSearchParams<{ id: string; date?: string }>();
  const db = useSQLiteContext();
  const router = useRouter();
  const { theme } = useTheme();
  const [template, setTemplate] = useState<Template | null>(null);
  const [exercises, setExercises] = useState<TemplateExercise[]>([]);
  const [inProgress, setInProgress] = useState<string | null>(null);

  const reload = useCallback(async () => {
    const [t, e, s] = await Promise.all([getTemplate(db, id), listTemplateExercises(db, id), findSessionInProgress(db, id)]);
    setTemplate(t);
    setExercises(e);
    setInProgress(s);
  }, [db, id]);
  useEffect(() => {
    void reload();
  }, [reload]);
  useFocusEffect(
    useCallback(() => {
      void reload();
    }, [reload]),
  );

  if (!template) {
    return (
      <Screen>
        <BackButton />
      </Screen>
    );
  }

  const start = async () => {
    const localDate = date && isValidLocalDate(date) ? date : toLocalDate(new Date());
    const sessionId = inProgress ?? (await startSession(db, template, localDate));
    router.push({ pathname: '/sesion/[id]', params: { id: sessionId } });
  };
  const totalSets = exercises.reduce((n, e) => n + e.targetSets, 0);
  const caption = [`${exercises.length} ejercicios`, `${totalSets} series`, template.minutes ? `${template.minutes} min` : null].filter(Boolean).join(' · ');

  return (
    <Screen footer={<PrimaryButton label={inProgress ? 'Continuar entrenamiento' : 'Empezar entrenamiento'} onPress={() => void start()} disabled={exercises.length === 0} />}>
      <BackButton />
      <Title caption={caption}>{template.name}</Title>
      <Section>Ejercicios</Section>
      {exercises.map((e) => (
        <View key={e.id} style={styles.row}>
          <Pressable onLongPress={() => void removeTemplateExercise(db, e.id).then(reload)} accessibilityRole="button" accessibilityLabel={`${e.name}, mantén pulsado para quitar`} style={styles.name}>
            <Text numberOfLines={1} style={{ color: theme.ink, fontSize: font.body }}>{e.name}</Text>
          </Pressable>
          <Pressable onPress={() => void setTargetSets(db, e.id, e.targetSets - 1).then(reload)} accessibilityRole="button" accessibilityLabel={`Menos series de ${e.name}`} style={styles.step}>
            <Text style={{ color: theme.ink2, fontSize: 18 }}>−</Text>
          </Pressable>
          <Text accessibilityLabel={`${e.targetSets} series`} style={{ color: theme.ink, fontSize: font.body, width: 62, textAlign: 'center', fontVariant: ['tabular-nums'] }}>
            {e.targetSets} series
          </Text>
          <Pressable onPress={() => void setTargetSets(db, e.id, e.targetSets + 1).then(reload)} accessibilityRole="button" accessibilityLabel={`Más series de ${e.name}`} style={styles.step}>
            <Text style={{ color: theme.ink2, fontSize: 18 }}>+</Text>
          </Pressable>
        </View>
      ))}
      <InlineAdd
        placeholder="Nuevo ejercicio"
        onSubmit={(text) => {
          const name = cleanTitle(text);
          if (name) void addTemplateExercise(db, template.id, name).then(reload);
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: touch, flexDirection: 'row', alignItems: 'center' },
  name: { flex: 1, minHeight: touch, justifyContent: 'center', paddingRight: space.sm },
  step: { width: 40, height: touch, alignItems: 'center', justifyContent: 'center' },
});

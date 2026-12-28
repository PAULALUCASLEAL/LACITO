import { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';

import { cleanTitle } from '@/features/tasks/domain/tasks';
import { addTemplateExercise, listExerciseNames, listTemplateExercises } from '@/features/training/data/sessionRepo';
import {
  EQUIPMENT, EXERCISE_CATALOG, MUSCLE_GROUPS, normalize, searchCatalog, type Equipment, type MuscleGroup,
} from '@/features/training/domain/exerciseCatalog';
import { BackButton, Check, Empty, Row, Screen, Title } from '@/ui/components';
import { useTheme } from '@/ui/theme/ThemeProvider';
import { font, radius, space, touch } from '@/ui/theme/tokens';

function Chips<T extends string>({ label, options, value, onChange }: { label: string; options: readonly T[]; value: T | null; onChange: (v: T | null) => void }) {
  const { theme } = useTheme();
  const chip = (text: string, v: T | null) => {
    const selected = value === v;
    return (
      <Pressable key={text} onPress={() => onChange(v)} accessibilityRole="radio" accessibilityState={{ selected }} accessibilityLabel={`${label}: ${text}`} style={[styles.chip, { backgroundColor: selected ? theme.ink : theme.surface }]}>
        <Text style={{ fontSize: 13, color: selected ? theme.bg : theme.ink, fontWeight: selected ? '600' : '400' }}>{text}</Text>
      </Pressable>
    );
  };
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} accessibilityRole="radiogroup" accessibilityLabel={label} contentContainerStyle={styles.chips} style={styles.chipRow}>
      {chip('Todo', null)}
      {options.map((o) => chip(o, o))}
    </ScrollView>
  );
}

export default function ExercisePickerScreen() {
  const { template } = useLocalSearchParams<{ template: string }>();
  const db = useSQLiteContext();
  const { theme } = useTheme();
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<MuscleGroup | null>(null);
  const [equipment, setEquipment] = useState<Equipment | null>(null);
  const [inRoutine, setInRoutine] = useState<Set<string>>(new Set());
  const [own, setOwn] = useState<string[]>([]);

  const reload = useCallback(async () => {
    const [current, names] = await Promise.all([listTemplateExercises(db, template), listExerciseNames(db)]);
    setInRoutine(new Set(current.map((e) => normalize(e.name))));
    const catalog = new Set(EXERCISE_CATALOG.map((e) => normalize(e.name)));
    setOwn(names.filter((n) => !catalog.has(normalize(n))));
  }, [db, template]);
  useEffect(() => {
    void reload();
  }, [reload]);

  const results = useMemo(() => searchCatalog({ query, group, equipment }), [query, group, equipment]);
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const ownResults = group || equipment ? [] : own.filter((n) => words.every((w) => normalize(n).includes(w)));
  const typed = cleanTitle(query);
  const exists = typed !== null && (EXERCISE_CATALOG.some((e) => normalize(e.name) === normalize(typed)) || own.some((n) => normalize(n) === normalize(typed)));

  const add = (name: string) => {
    if (inRoutine.has(normalize(name))) return;
    void addTemplateExercise(db, template, name).then(reload);
  };
  const row = (name: string, right: string) => {
    const added = inRoutine.has(normalize(name));
    return (
      <Row
        key={name}
        lead={<Check checked={added} />}
        title={name}
        right={right}
        muted={added}
        onPress={() => add(name)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: added }}
        accessibilityLabel={name}
      />
    );
  };

  return (
    <Screen>
      <BackButton />
      <Title caption={`${results.length + ownResults.length} ejercicios`}>Ejercicios</Title>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Buscar"
        placeholderTextColor={theme.ink2}
        accessibilityLabel="Buscar ejercicio"
        autoCorrect={false}
        returnKeyType="search"
        style={[styles.search, { backgroundColor: theme.surface, color: theme.ink }]}
      />
      <Chips label="Zona" options={MUSCLE_GROUPS} value={group} onChange={setGroup} />
      <Chips label="Material" options={EQUIPMENT} value={equipment} onChange={setEquipment} />
      <View style={{ height: space.sm }} />
      {typed && !exists ? (
        <Row lead={<Text style={{ width: 22, textAlign: 'center', color: theme.ink2, fontSize: 18 }}>+</Text>} title={`Crear «${typed}»`} onPress={() => { add(typed); setQuery(''); }} />
      ) : null}
      {ownResults.map((n) => row(n, 'Propio'))}
      {results.map((e) => row(e.name, group ? e.equipment : e.group))}
      {results.length + ownResults.length === 0 && !typed ? <Empty>Sin ejercicios</Empty> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  search: { minHeight: touch, borderRadius: radius.md, paddingHorizontal: space.md, fontSize: font.body },
  chipRow: { flexGrow: 0, marginTop: space.sm, marginHorizontal: -space.xl },
  chips: { gap: 6, paddingHorizontal: space.xl },
  chip: { minHeight: 34, paddingHorizontal: 13, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
});

import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';

import { isoWeekday, toLocalDate } from '@/core/dates';
import { addPlannedWorkout } from '@/features/training/data/trainingRepo';
import { WEEKDAY_SHORT } from '@/features/training/domain/week';
import { PrimaryButton, Screen, Section, Title } from '@/ui/components';
import { useTheme } from '@/ui/theme/ThemeProvider';
import { font, radius, space, touch } from '@/ui/theme/tokens';

export default function NewWorkoutScreen() {
  const router = useRouter();
  const db = useSQLiteContext();
  const { theme } = useTheme();
  const [name, setName] = useState('');
  const [minutes, setMinutes] = useState('');
  const [weekday, setWeekday] = useState(() => isoWeekday(toLocalDate(new Date())));

  const parsedMinutes = minutes.trim() === '' ? null : Number(minutes);
  const minutesValid = parsedMinutes === null || (Number.isInteger(parsedMinutes) && parsedMinutes > 0 && parsedMinutes <= 600);
  const valid = name.trim().length > 0 && minutesValid;

  const save = async () => {
    if (!valid) return;
    await addPlannedWorkout(db, { weekday, name: name.trim(), minutes: parsedMinutes });
    router.back();
  };

  const input = [styles.input, { borderColor: theme.line, color: theme.ink, backgroundColor: theme.bg }];
  return (
    <Screen footer={<PrimaryButton label="Guardar" onPress={() => void save()} disabled={!valid} />}>
      <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Volver" hitSlop={12} style={styles.back}>
        <Text style={{ fontSize: 22, color: theme.ink }}>‹</Text>
      </Pressable>
      <Title>Nuevo entreno</Title>
      <Section>Nombre</Section>
      <TextInput value={name} onChangeText={setName} placeholder="Nombre" placeholderTextColor={theme.muted} accessibilityLabel="Nombre del entreno" autoFocus style={input} />
      <Section>Día</Section>
      <View style={styles.days}>
        {WEEKDAY_SHORT.map((label, i) => {
          const selected = weekday === i + 1;
          return (
            <Pressable
              key={label}
              onPress={() => setWeekday(i + 1)}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              accessibilityLabel={label}
              style={[styles.day, { backgroundColor: selected ? theme.ink : theme.surface }]}
            >
              <Text style={{ fontSize: 12, color: selected ? theme.bg : theme.ink }}>{label}</Text>
            </Pressable>
          );
        })}
      </View>
      <Section>Duración (min)</Section>
      <TextInput value={minutes} onChangeText={setMinutes} placeholder="Opcional" placeholderTextColor={theme.muted} keyboardType="number-pad" accessibilityLabel="Duración en minutos" style={input} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  input: { minHeight: touch, borderWidth: 1, borderRadius: radius.md, paddingHorizontal: space.md, fontSize: font.body },
  days: { flexDirection: 'row', gap: 6 },
  day: { flex: 1, minHeight: touch, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  back: { width: 44, height: 44, justifyContent: 'center', marginTop: -16, marginBottom: 8 },
});

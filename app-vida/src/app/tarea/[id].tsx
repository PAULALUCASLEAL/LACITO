import { useCallback, useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';

import { addTask, deleteTask, getTaskWithSubtasks, setTaskDone, updateTask } from '@/features/tasks/data/tasksRepo';
import { cleanTitle, type Task } from '@/features/tasks/domain/tasks';
import { BackButton, Check, InlineAdd, Row, Screen, Section, Title } from '@/ui/components';
import { useTheme } from '@/ui/theme/ThemeProvider';
import { font, radius, space } from '@/ui/theme/tokens';

export default function TaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const db = useSQLiteContext();
  const router = useRouter();
  const { theme } = useTheme();
  const [task, setTask] = useState<Task | null>(null);
  const [subtasks, setSubtasks] = useState<Task[]>([]);
  const [notes, setNotes] = useState('');

  const reload = useCallback(async () => {
    const data = await getTaskWithSubtasks(db, id);
    setTask(data.task);
    setSubtasks(data.subtasks);
    return data.task;
  }, [db, id]);

  useEffect(() => {
    void reload().then((t) => setNotes(t?.notes ?? ''));
  }, [reload]);

  if (!task) {
    return (
      <Screen>
        <BackButton />
      </Screen>
    );
  }

  const done = subtasks.filter((s) => s.completedAt !== null).length;
  const remove = () =>
    Alert.alert('Eliminar tarea', task.title, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => void deleteTask(db, task.id).then(() => router.back()) },
    ]);

  return (
    <Screen>
      <BackButton />
      <Title caption={subtasks.length > 0 ? `${done} de ${subtasks.length}` : undefined}>{task.title}</Title>
      {subtasks.length > 0 ? (
        <View style={[styles.track, { backgroundColor: theme.surface }]}>
          <View style={{ width: `${(done / subtasks.length) * 100}%`, height: 4, borderRadius: 2, backgroundColor: theme.accent }} />
        </View>
      ) : null}
      {subtasks.map((s) => {
        const checked = s.completedAt !== null;
        return (
          <Row
            key={s.id}
            lead={<Check checked={checked} />}
            title={s.title}
            muted={checked}
            onPress={() => void setTaskDone(db, s.id, !checked).then(reload)}
            onLongPress={() => void deleteTask(db, s.id).then(reload)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked }}
          />
        );
      })}
      <InlineAdd
        placeholder="Nueva subtarea"
        onSubmit={(text) => {
          const title = cleanTitle(text);
          if (title) void addTask(db, { title, localDate: null, parentId: task.id }).then(reload);
        }}
      />
      <Section>Notas</Section>
      <TextInput
        value={notes}
        onChangeText={setNotes}
        onBlur={() => void updateTask(db, task.id, { notes })}
        multiline
        placeholder="Notas"
        placeholderTextColor={theme.ink2}
        accessibilityLabel="Notas"
        style={[styles.notes, { color: theme.ink, borderColor: theme.line }]}
      />
      <Pressable onPress={remove} accessibilityRole="button" style={styles.remove}>
        <Text style={{ color: theme.link, fontSize: font.body }}>Eliminar tarea</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  track: { height: 4, borderRadius: 2, marginTop: -8, marginBottom: space.md },
  notes: { minHeight: 96, borderWidth: 1, borderRadius: radius.md, padding: space.md, fontSize: font.body, textAlignVertical: 'top' },
  remove: { minHeight: 44, justifyContent: 'center', marginTop: space.xl },
});

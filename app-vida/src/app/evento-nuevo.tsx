import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';

import { addMonths, firstOfMonth, formatMonthYear, formatShortDate, isValidLocalDate, parseTime, toLocalDate, type LocalDate } from '@/core/dates';
import { addEvent, deleteEvent, getEvent, listEventTypes, setEventTypeColor, updateEvent } from '@/features/agenda/data/agendaRepo';
import { EVENT_COLORS, type EventField } from '@/features/agenda/domain/eventTypes';
import { validateDraft, type DraftError, type EventDraft, type EventType } from '@/features/agenda/domain/events';
import { BackButton, PrimaryButton, Screen, Section, Title } from '@/ui/components';
import { MonthGrid } from '@/ui/components/MonthGrid';
import { useTheme } from '@/ui/theme/ThemeProvider';
import { font, space, touch } from '@/ui/theme/tokens';

const ERRORS: Record<DraftError, string> = {
  endBeforeStart: 'La vuelta es anterior a la salida',
  endTimeBeforeStart: 'La hora de fin es anterior al inicio',
  endTimeWithoutStart: 'Falta la hora de inicio',
};

export default function NewEventScreen() {
  const params = useLocalSearchParams<{ date?: string; id?: string }>();
  const router = useRouter();
  const db = useSQLiteContext();
  const { theme } = useTheme();
  const initialDate = params.date && isValidLocalDate(params.date) ? params.date : toLocalDate(new Date());

  const editingId = params.id ?? null;
  const [types, setTypes] = useState<EventType[]>([]);
  const [typeId, setTypeId] = useState<string | null>(null);
  const [date, setDate] = useState<LocalDate>(initialDate);
  const [endDate, setEndDate] = useState<LocalDate | null>(null);
  const [time, setTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [details, setDetails] = useState<Record<string, string>>({});
  const [openPicker, setOpenPicker] = useState<'date' | 'endDate' | null>(null);
  const [pickerMonth, setPickerMonth] = useState<LocalDate>(firstOfMonth(initialDate));

  useEffect(() => {
    let alive = true;
    void (async () => {
      const [t, event] = await Promise.all([listEventTypes(db), editingId ? getEvent(db, editingId) : null]);
      if (!alive) return;
      setTypes(t);
      if (event) {
        setTypeId(event.typeId);
        setDate(event.localDate);
        setEndDate(event.endDate);
        setTime(event.startTime ?? '');
        setEndTime(event.endTime ?? '');
        setDetails(event.details);
        setPickerMonth(firstOfMonth(event.localDate));
      } else {
        setTypeId((current) => current ?? t[0]?.id ?? null);
      }
    })();
    return () => {
      alive = false;
    };
  }, [db, editingId]);

  const type = types.find((t) => t.id === typeId);
  const has = (kind: EventField['kind']) => !!type?.fields.some((f) => f.kind === kind);
  const startTime = time.trim() ? parseTime(time) : null;
  const finishTime = endTime.trim() ? parseTime(endTime) : null;
  const timesOk = (!time.trim() || startTime !== null) && (!endTime.trim() || finishTime !== null);

  const draft: EventDraft | null = type
    ? {
        typeId: type.id,
        localDate: date,
        endDate: has('endDate') ? endDate : null,
        startTime: has('time') ? startTime : null,
        endTime: has('endTime') ? finishTime : null,
        details: Object.fromEntries(type.fields.filter((f) => f.kind === 'text').map((f) => [f.key, (details[f.key] ?? '').trim()]).filter(([, v]) => v !== '')),
      }
    : null;
  const error = draft ? validateDraft(draft) : null;
  const message = !timesOk ? 'Hora no válida (ej. 9:30)' : error ? ERRORS[error] : null;

  const save = async () => {
    if (!draft || message) return;
    if (editingId) await updateEvent(db, editingId, draft);
    else await addEvent(db, draft);
    router.back();
  };
  const remove = () => {
    if (!editingId) return;
    Alert.alert('Eliminar evento', type?.name ?? '', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => void deleteEvent(db, editingId).then(() => router.back()) },
    ]);
  };

  const pickColor = (color: string) => {
    if (!type) return;
    setTypes((list) => list.map((t) => (t.id === type.id ? { ...t, color } : t)));
    void setEventTypeColor(db, type.id, color);
  };

  const line = [styles.field, { borderBottomColor: theme.line }];
  const renderField = (field: EventField) => {
    if (field.kind === 'date' || field.kind === 'endDate') {
      const value = field.kind === 'date' ? date : endDate;
      const open = openPicker === field.kind;
      return (
        <View key={field.key}>
          <Pressable
            onPress={() => {
              setPickerMonth(firstOfMonth(value ?? date));
              setOpenPicker(open ? null : (field.kind as 'date' | 'endDate'));
            }}
            accessibilityRole="button"
            accessibilityLabel={`${field.label}: ${value ? formatShortDate(value) : 'sin elegir'}`}
            style={line}
          >
            <Text style={{ color: theme.ink2, fontSize: font.body }}>{field.label}</Text>
            <Text style={{ color: value ? theme.ink : theme.muted, fontSize: font.body }}>{value ? formatShortDate(value) : 'Elegir'}</Text>
          </Pressable>
          {open ? (
            <View style={{ paddingVertical: space.sm }}>
              <View style={styles.monthNav}>
                <Pressable onPress={() => setPickerMonth(addMonths(pickerMonth, -1))} accessibilityRole="button" accessibilityLabel="Mes anterior" style={styles.arrow}>
                  <Text style={{ fontSize: 20, color: theme.ink }}>‹</Text>
                </Pressable>
                <Text style={{ color: theme.ink, fontSize: font.body, fontWeight: '600' }}>{formatMonthYear(pickerMonth)}</Text>
                <Pressable onPress={() => setPickerMonth(addMonths(pickerMonth, 1))} accessibilityRole="button" accessibilityLabel="Mes siguiente" style={styles.arrow}>
                  <Text style={{ fontSize: 20, color: theme.ink }}>›</Text>
                </Pressable>
              </View>
              <MonthGrid
                month={pickerMonth}
                selected={value}
                onSelect={(d) => {
                  if (field.kind === 'date') setDate(d);
                  else setEndDate(d);
                  setOpenPicker(null);
                }}
              />
            </View>
          ) : null}
        </View>
      );
    }
    const isTime = field.kind === 'time' || field.kind === 'endTime';
    const value = field.kind === 'time' ? time : field.kind === 'endTime' ? endTime : (details[field.key] ?? '');
    const onChange = (v: string) => {
      if (field.kind === 'time') setTime(v);
      else if (field.kind === 'endTime') setEndTime(v);
      else setDetails((d) => ({ ...d, [field.key]: v }));
    };
    return (
      <View key={field.key} style={line}>
        <Text style={{ color: theme.ink2, fontSize: font.body }}>{field.label}</Text>
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder={isTime ? '00:00' : 'Añadir'}
          placeholderTextColor={theme.muted}
          keyboardType={isTime ? 'numbers-and-punctuation' : 'default'}
          accessibilityLabel={field.label}
          style={[styles.input, { color: theme.ink }]}
        />
      </View>
    );
  };

  return (
    <Screen footer={<PrimaryButton label="Guardar" onPress={() => void save()} disabled={!draft || !!message} />}>
      <BackButton />
      <Title>{editingId ? 'Evento' : 'Nuevo evento'}</Title>
      <View style={styles.types}>
        {types.map((t) => {
          const selected = t.id === typeId;
          return (
            <Pressable key={t.id} onPress={() => setTypeId(t.id)} accessibilityRole="radio" accessibilityState={{ selected }} accessibilityLabel={t.name} style={styles.type}>
              <View style={[styles.ring, { borderColor: selected ? theme.ink : 'transparent' }]}>
                <View style={[styles.badge, { backgroundColor: t.color }]}>
                  <Text style={{ fontSize: 15, fontWeight: '700', color: '#1C1C1E' }}>{t.letter}</Text>
                </View>
              </View>
              <Text style={{ fontSize: 11.5, color: selected ? theme.ink : theme.ink2, fontWeight: selected ? '600' : '400' }}>{t.name}</Text>
            </Pressable>
          );
        })}
      </View>
      <Section>Detalles</Section>
      {type?.fields.map(renderField)}
      {message ? <Text accessibilityLiveRegion="polite" style={{ color: theme.link, fontSize: font.small, marginTop: space.sm }}>{message}</Text> : null}
      <Section>Color</Section>
      <View style={styles.colors}>
        {EVENT_COLORS.map((c, i) => {
          const selected = type?.color === c;
          return (
            <Pressable key={c} onPress={() => pickColor(c)} accessibilityRole="radio" accessibilityState={{ selected }} accessibilityLabel={`Color ${i + 1}`} hitSlop={6} style={[styles.ringSmall, { borderColor: selected ? theme.ink : 'transparent' }]}>
              <View style={[styles.swatch, { backgroundColor: c }]} />
            </Pressable>
          );
        })}
      </View>
      {editingId ? (
        <Pressable onPress={remove} accessibilityRole="button" style={{ minHeight: touch, justifyContent: 'center', marginTop: space.xl }}>
          <Text style={{ color: theme.link, fontSize: font.body }}>Eliminar evento</Text>
        </Pressable>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  types: { flexDirection: 'row', flexWrap: 'wrap', rowGap: space.md },
  type: { width: '25%', alignItems: 'center', gap: 4, minHeight: touch },
  ring: { borderWidth: 1.5, borderRadius: 26, padding: 2 },
  badge: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  field: { minHeight: touch, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.md, borderBottomWidth: 1 },
  input: { flex: 1, minHeight: touch, textAlign: 'right', fontSize: font.body, padding: 0 },
  monthNav: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: space.xs },
  arrow: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  colors: { flexDirection: 'row', gap: space.sm, marginTop: space.xs },
  ringSmall: { borderWidth: 1.5, borderRadius: 20, padding: 2 },
  swatch: { width: 30, height: 30, borderRadius: 15 },
});

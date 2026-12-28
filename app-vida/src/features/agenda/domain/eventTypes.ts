export type EventFieldKind = 'date' | 'endDate' | 'time' | 'endTime' | 'text' | 'allDay';
export type EventField = { key: string; label: string; kind: EventFieldKind };
export type EventTypeDef = { key: string; name: string; letter: string; color: string; fields: readonly EventField[] };

export const EVENT_COLORS = ['#F3C9D1', '#F3E3A6', '#D6D6DB', '#CFE0C9', '#C9DCEE', '#DCD3F0', '#F2D2B6'] as const;

const f = (key: string, label: string, kind: EventFieldKind): EventField => ({ key, label, kind });
const DATE = f('date', 'Fecha', 'date');
const TIME = f('time', 'Hora', 'time');
const UNTIL = f('endTime', 'Hasta', 'endTime');

/**
 * Preset event types offered to every new account. Each account can recolour them.
 * Reminders and repetition are not listed until they actually work.
 */
export const DEFAULT_EVENT_TYPES: readonly EventTypeDef[] = [
  { key: 'work', name: 'Trabajo', letter: 'T', color: EVENT_COLORS[2], fields: [DATE, TIME, UNTIL, f('place', 'Lugar', 'text')] },
  { key: 'class', name: 'Clase', letter: 'C', color: EVENT_COLORS[2], fields: [DATE, TIME, UNTIL, f('subject', 'Asignatura', 'text')] },
  { key: 'exam', name: 'Examen', letter: 'E', color: EVENT_COLORS[1], fields: [DATE, TIME, f('subject', 'Asignatura', 'text'), f('room', 'Aula', 'text')] },
  { key: 'doctor', name: 'Médico', letter: 'M', color: EVENT_COLORS[4], fields: [DATE, TIME, f('consultation', 'Consulta', 'text'), f('center', 'Centro', 'text')] },
  { key: 'holiday', name: 'Fiesta', letter: 'F', color: EVENT_COLORS[0], fields: [DATE, f('reason', 'Motivo', 'text')] },
  { key: 'trip', name: 'Viaje', letter: 'V', color: EVENT_COLORS[3], fields: [f('date', 'Salida', 'date'), f('endDate', 'Vuelta', 'endDate'), f('destination', 'Destino', 'text')] },
  { key: 'appointment', name: 'Cita', letter: 'Q', color: EVENT_COLORS[5], fields: [DATE, TIME, f('with', 'Con', 'text'), f('place', 'Lugar', 'text')] },
  { key: 'other', name: 'Otro', letter: '+', color: EVENT_COLORS[6], fields: [DATE, TIME, f('title', 'Título', 'text')] },
];

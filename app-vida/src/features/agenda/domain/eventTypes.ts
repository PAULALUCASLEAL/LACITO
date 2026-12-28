export type EventFieldKind = 'date' | 'time' | 'text' | 'toggle' | 'reminder' | 'repeat';
export type EventField = { key: string; label: string; kind: EventFieldKind };
export type EventType = { key: string; name: string; letter: string; color: string; fields: readonly EventField[] };

export const EVENT_COLORS = ['#F3C9D1', '#F3E3A6', '#D6D6DB', '#CFE0C9', '#C9DCEE', '#DCD3F0', '#F2D2B6'] as const;

const f = (key: string, label: string, kind: EventFieldKind): EventField => ({ key, label, kind });
const DATE = f('date', 'Fecha', 'date');
const TIME = f('time', 'Hora', 'time');

/** Preset event types offered to every new account. Each account can recolour or edit them. */
export const DEFAULT_EVENT_TYPES: readonly EventType[] = [
  { key: 'work', name: 'Trabajo', letter: 'T', color: EVENT_COLORS[2], fields: [DATE, TIME, f('place', 'Lugar', 'text'), f('repeat', 'Repetir', 'repeat')] },
  { key: 'class', name: 'Clase', letter: 'C', color: EVENT_COLORS[2], fields: [DATE, TIME, f('subject', 'Asignatura', 'text'), f('repeat', 'Repetir', 'repeat')] },
  { key: 'exam', name: 'Examen', letter: 'E', color: EVENT_COLORS[1], fields: [DATE, TIME, f('subject', 'Asignatura', 'text'), f('room', 'Aula', 'text'), f('reminder', 'Aviso', 'reminder')] },
  { key: 'doctor', name: 'Médico', letter: 'M', color: EVENT_COLORS[4], fields: [DATE, TIME, f('consultation', 'Consulta', 'text'), f('center', 'Centro', 'text'), f('reminder', 'Aviso', 'reminder')] },
  { key: 'holiday', name: 'Fiesta', letter: 'F', color: EVENT_COLORS[0], fields: [DATE, f('allDay', 'Todo el día', 'toggle'), f('reason', 'Motivo', 'text')] },
  { key: 'trip', name: 'Viaje', letter: 'V', color: EVENT_COLORS[3], fields: [f('start', 'Salida', 'date'), f('end', 'Vuelta', 'date'), f('destination', 'Destino', 'text')] },
  { key: 'appointment', name: 'Cita', letter: 'Q', color: EVENT_COLORS[5], fields: [DATE, TIME, f('with', 'Con', 'text'), f('place', 'Lugar', 'text')] },
  { key: 'other', name: 'Otro', letter: '+', color: EVENT_COLORS[6], fields: [DATE, TIME, f('title', 'Título', 'text')] },
];

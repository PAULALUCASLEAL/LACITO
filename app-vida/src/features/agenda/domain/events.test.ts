import { monthGrid, parseTime } from '@/core/dates';
import { DEFAULT_EVENT_TYPES } from './eventTypes';
import { eventsOn, eventTimeLabel, eventTitle, validateDraft, type CalendarEvent, type EventType } from './events';

const ev = (o: Partial<CalendarEvent> & { id: string }): CalendarEvent => ({
  typeId: 't', localDate: '2027-01-04', endDate: null, startTime: null, endTime: null, details: {}, ...o,
});
const exam: EventType = { id: 't', ...DEFAULT_EVENT_TYPES.find((t) => t.key === 'exam')! };

describe('eventsOn', () => {
  it('puts all-day events first and sorts the rest by time', () => {
    const list = [ev({ id: 'b', startTime: '18:00' }), ev({ id: 'a' }), ev({ id: 'c', startTime: '09:00' })];
    expect(eventsOn(list, '2027-01-04').map((e) => e.id)).toEqual(['a', 'c', 'b']);
  });

  it('includes every day of a multi-day event and nothing outside it', () => {
    const trip = [ev({ id: 'trip', localDate: '2027-01-08', endDate: '2027-01-10' })];
    expect(eventsOn(trip, '2027-01-07')).toHaveLength(0);
    expect(eventsOn(trip, '2027-01-09')).toHaveLength(1);
    expect(eventsOn(trip, '2027-01-10')).toHaveLength(1);
    expect(eventsOn(trip, '2027-01-11')).toHaveLength(0);
  });
});

describe('event labels', () => {
  it('uses the first filled text detail, else the type name', () => {
    expect(eventTitle(ev({ id: 'x', details: { room: 'A2', subject: ' Anatomía ' } }), exam)).toBe('Anatomía');
    expect(eventTitle(ev({ id: 'x', details: { subject: '  ' } }), exam)).toBe('Examen');
    expect(eventTitle(ev({ id: 'x' }), undefined)).toBe('Evento');
  });

  it('formats time ranges', () => {
    expect(eventTimeLabel(ev({ id: 'x' }))).toBe('');
    expect(eventTimeLabel(ev({ id: 'x', startTime: '10:00' }))).toBe('10:00');
    expect(eventTimeLabel(ev({ id: 'x', startTime: '08:00', endTime: '15:00' }))).toBe('08:00–15:00');
  });
});

describe('validateDraft', () => {
  const base = { typeId: 't', localDate: '2027-01-08', endDate: null, startTime: null, endTime: null, details: {} };
  it('accepts a plain event', () => expect(validateDraft(base)).toBeNull());
  it('rejects a return before the departure', () =>
    expect(validateDraft({ ...base, endDate: '2027-01-07' })).toBe('endBeforeStart'));
  it('rejects an end time without or before the start', () => {
    expect(validateDraft({ ...base, endTime: '10:00' })).toBe('endTimeWithoutStart');
    expect(validateDraft({ ...base, startTime: '10:00', endTime: '09:00' })).toBe('endTimeBeforeStart');
  });
});

describe('date helpers', () => {
  it('builds a Monday-first month grid', () => {
    const grid = monthGrid('2027-01-15');
    expect(grid[0]).toEqual([null, null, null, null, '2027-01-01', '2027-01-02', '2027-01-03']);
    expect(grid).toHaveLength(5);
    expect(grid[4]?.[6]).toBe('2027-01-31');
    expect(monthGrid('2027-02-01')).toHaveLength(4);
  });

  it('parses times of day', () => {
    expect(parseTime('9:30')).toBe('09:30');
    expect(parseTime('930')).toBeNull();
    expect(parseTime('18')).toBe('18:00');
    expect(parseTime('0930')).toBe('09:30');
    expect(parseTime('24:00')).toBeNull();
    expect(parseTime('abc')).toBeNull();
  });
});

import type { CalendarEvent } from './events';
import { layoutDay, layoutWeek } from './weekLayout';

const ev = (o: Partial<CalendarEvent> & { id: string }): CalendarEvent => ({
  typeId: 't', localDate: '2027-01-04', endDate: null, startTime: null, endTime: null, details: {}, ...o,
});

describe('layoutDay', () => {
  it('gives an event without end time one hour', () => {
    const [b] = layoutDay([ev({ id: 'a', startTime: '10:00' })]);
    expect([b?.start, b?.end, b?.col, b?.cols]).toEqual([600, 660, 0, 1]);
  });

  it('puts overlapping events side by side and reuses free columns', () => {
    const out = layoutDay([
      ev({ id: 'a', startTime: '08:00', endTime: '15:00' }),
      ev({ id: 'b', startTime: '10:00', endTime: '11:00' }),
      ev({ id: 'c', startTime: '12:00', endTime: '13:00' }),
      ev({ id: 'd', startTime: '16:00' }),
    ]);
    const by = Object.fromEntries(out.map((b) => [b.event.id, [b.col, b.cols]]));
    expect(by).toEqual({ a: [0, 2], b: [1, 2], c: [1, 2], d: [0, 1] });
  });

  it('does not treat back-to-back events as overlapping', () => {
    const out = layoutDay([ev({ id: 'a', startTime: '09:00', endTime: '10:00' }), ev({ id: 'b', startTime: '10:00', endTime: '11:00' })]);
    expect(out.map((b) => b.cols)).toEqual([1, 1]);
  });
});

describe('layoutWeek', () => {
  it('separates all-day and multi-day events from timed ones', () => {
    const week = layoutWeek('2027-01-04', [
      ev({ id: 'trip', localDate: '2027-01-08', endDate: '2027-01-10' }),
      ev({ id: 'holiday', localDate: '2027-01-06' }),
      ev({ id: 'exam', localDate: '2027-01-06', startTime: '10:00' }),
    ]);
    expect(week.days.map((d) => d.allDay.map((e) => e.id))).toEqual([[], [], ['holiday'], [], ['trip'], ['trip'], ['trip']]);
    expect(week.days[2]?.timed.map((b) => b.event.id)).toEqual(['exam']);
  });

  it('shows 8 to 20 by default and widens for early or late events', () => {
    expect(layoutWeek('2027-01-04', [])).toMatchObject({ startHour: 8, endHour: 20 });
    const week = layoutWeek('2027-01-04', [ev({ id: 'a', startTime: '06:30' }), ev({ id: 'b', startTime: '21:00', endTime: '22:30' })]);
    expect(week).toMatchObject({ startHour: 6, endHour: 23 });
  });
});

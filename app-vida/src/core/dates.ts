/** Local calendar date as `YYYY-MM-DD`. */
export type LocalDate = string;

const pad = (n: number) => String(n).padStart(2, '0');

export function toLocalDate(d: Date): LocalDate {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function parse(date: LocalDate): Date {
  const [y, m, d] = date.split('-').map(Number);
  if (!y || !m || !d) throw new Error(`Invalid local date: ${date}`);
  return new Date(y, m - 1, d);
}

export function addDays(date: LocalDate, days: number): LocalDate {
  const d = parse(date);
  d.setDate(d.getDate() + days);
  return toLocalDate(d);
}

/** ISO weekday: 1 = Monday … 7 = Sunday. */
export function isoWeekday(date: LocalDate): number {
  const wd = parse(date).getDay();
  return wd === 0 ? 7 : wd;
}

export function mondayOf(date: LocalDate): LocalDate {
  return addDays(date, 1 - isoWeekday(date));
}

export function dayOfMonth(date: LocalDate): number {
  return parse(date).getDate();
}

const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const WEEKDAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const MONTHS_LONG = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

/** `4–10 ene` or `28 dic–3 ene`. */
export function formatWeekRange(monday: LocalDate): string {
  const a = parse(monday);
  const b = parse(addDays(monday, 6));
  const ma = MONTHS[a.getMonth()];
  const mb = MONTHS[b.getMonth()];
  return ma === mb ? `${a.getDate()}–${b.getDate()} ${mb}` : `${a.getDate()} ${ma}–${b.getDate()} ${mb}`;
}

/** `Lunes, 4 de enero`. */
export function formatLongDate(date: LocalDate): string {
  const d = parse(date);
  return `${WEEKDAYS[isoWeekday(date) - 1]}, ${d.getDate()} de ${MONTHS_LONG[d.getMonth()]}`;
}

const WEEKDAYS_SHORT = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

/** `Lun 4 ene`. */
export function formatShortDate(date: LocalDate): string {
  const d = parse(date);
  return `${WEEKDAYS_SHORT[isoWeekday(date) - 1]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

export function isValidLocalDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  try {
    return toLocalDate(parse(value)) === value;
  } catch {
    return false;
  }
}

export function firstOfMonth(date: LocalDate): LocalDate {
  return `${date.slice(0, 7)}-01`;
}

export function addMonths(date: LocalDate, months: number): LocalDate {
  const d = parse(firstOfMonth(date));
  d.setMonth(d.getMonth() + months);
  return toLocalDate(d);
}

/** `Enero 2027`. */
export function formatMonthYear(date: LocalDate): string {
  const d = parse(date);
  const name = MONTHS_LONG[d.getMonth()] ?? '';
  return `${name.charAt(0).toUpperCase()}${name.slice(1)} ${d.getFullYear()}`;
}

/** Weeks (Monday first) covering the month of `date`; days outside the month are null. */
export function monthGrid(date: LocalDate): (LocalDate | null)[][] {
  const first = firstOfMonth(date);
  const month = first.slice(0, 7);
  const weeks: (LocalDate | null)[][] = [];
  let cursor = mondayOf(first);
  while (cursor.slice(0, 7) <= month) {
    const week: (LocalDate | null)[] = [];
    for (let i = 0; i < 7; i += 1) {
      const day = addDays(cursor, i);
      week.push(day.slice(0, 7) === month ? day : null);
    }
    if (week.some((d) => d !== null)) weeks.push(week);
    cursor = addDays(cursor, 7);
  }
  return weeks;
}

/** Normalises `930`, `9:30`, `09.30` to `09:30`; null when it is not a time of day. */
export function parseTime(value: string): string | null {
  const m = value.trim().match(/^(\d{1,2})(?:[:.h](\d{2}))?$/) ?? value.trim().match(/^(\d{2})(\d{2})$/);
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2] ?? '0');
  if (h > 23 || min > 59) return null;
  return `${pad(h)}:${pad(min)}`;
}

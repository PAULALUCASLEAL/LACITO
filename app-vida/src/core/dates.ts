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

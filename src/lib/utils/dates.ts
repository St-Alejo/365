import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';

export function formatDateES(iso: string, pattern = 'd MMM yyyy'): string {
  return format(parseISO(iso), pattern, { locale: es });
}

export function formatRangeES(fromIso: string, toIso: string): string {
  const from = parseISO(fromIso);
  const to = parseISO(toIso);
  return `${format(from, 'd MMM', { locale: es })} – ${format(to, 'd MMM yyyy', { locale: es })}`;
}

export function currentMonth(): number {
  return new Date().getMonth() + 1;
}

export const MONTHS_ES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];

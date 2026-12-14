import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

function normalizeSearch(value: string) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('pt-BR').trim();
}

export function matchesSearch(query: string, ...values: Array<string | null | undefined>) {
  const term = normalizeSearch(query);
  return !term || values.some(value => value != null && normalizeSearch(value).includes(term));
}

export function formatArticleDate(value: string) {
  const timestamp = /^\d{4}-\d{2}-\d{2}$/.test(value);
  return new Intl.DateTimeFormat('pt-BR', { timeZone: timestamp ? 'UTC' : 'America/Sao_Paulo' })
    .format(new Date(value));
}

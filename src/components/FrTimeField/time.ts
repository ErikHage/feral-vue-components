import type { FrTimeFormat } from './types';

const HH_MM = /^([01]\d|2[0-3]):([0-5]\d)$/;

// An hour alone, hour and minutes split by ':', '.' or a space, or three or four digits; then an
// optional a, am, p or pm
const TYPED = /^(?:(\d{1,2})(?:[:. ](\d{2}))?|(\d{1,2})(\d{2}))\s*(?:([ap])m?)?$/;

const pad = (n: number) => String(n).padStart(2, '0');

/** Whether the value is a time of day as the model holds it, HH:mm on a 24-hour clock */
export function isTime(value: unknown): value is string {
  return typeof value === 'string' && HH_MM.test(value);
}

/**
 * The HH:mm time typed text stands for, or null when it stands for none. Case and surrounding
 * spaces are ignored; an am/pm suffix reads the hour on a 12-hour clock
 */
export function parseTime(text: string): string | null {
  const match = TYPED.exec(text.trim().toLowerCase());
  if (!match) {
    return null;
  }
  const [, hourAlone, minuteAfter, hourBefore, minuteDigits, meridiem] = match;
  let hour = Number(hourAlone ?? hourBefore);
  const minute = Number(minuteAfter ?? minuteDigits ?? 0);
  if (minute > 59) {
    return null;
  }
  if (meridiem) {
    if (hour < 1 || hour > 12) {
      return null;
    }
    hour = (hour % 12) + (meridiem === 'p' ? 12 : 0);
  } else if (hour > 23) {
    return null;
  }
  return `${pad(hour)}:${pad(minute)}`;
}

/** An HH:mm time as the field shows it: unchanged for 24hr, 2:30 PM for ampm */
export function formatTime(value: string, format: FrTimeFormat): string {
  if (format === '24hr') {
    return value;
  }
  const hour = Number(value.slice(0, 2));
  const minute = Number(value.slice(3));
  return `${hour % 12 || 12}:${pad(minute)} ${hour < 12 ? 'AM' : 'PM'}`;
}

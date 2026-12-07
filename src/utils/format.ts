// Formatting for display, the same in every UI. Times take epoch millis, an ISO string or a Date,
// and read in the viewer's own locale and time zone. A missing value formats as the placeholder

/** What a missing value shows as: an em dash */
export const PLACEHOLDER = '—';

/** A moment: epoch millis, an ISO string (a bare YYYY-MM-DD is that local day) or a Date */
export type FrTime = number | string | Date | null | undefined;

const DATE = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' });
const DATE_TIME = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' });
const DATE_TIME_SECONDS = new Intl.DateTimeFormat(undefined, {
  dateStyle: 'medium',
  timeStyle: 'medium',
});
const DAY = /^(\d{4})-(\d{2})-(\d{2})$/;

function isMissing(value: unknown): value is null | undefined | '' {
  return value === null || value === undefined || value === '';
}

function toDate(value: FrTime): Date | null {
  if (isMissing(value)) {
    return null;
  }
  // new Date('2026-10-26') is midnight UTC, the day before west of Greenwich: read it as the day
  const day = typeof value === 'string' ? DAY.exec(value) : null;
  const date = day
    ? new Date(Number(day[1]), Number(day[2]) - 1, Number(day[3]))
    : value instanceof Date
      ? value
      : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** The value, or the placeholder when there is none (null, undefined or '') */
export function orDash<T>(value: T): Exclude<T, null | undefined | ''> | typeof PLACEHOLDER {
  return isMissing(value) ? PLACEHOLDER : (value as Exclude<T, null | undefined | ''>);
}

/** A day, such as Oct 26, 2026 in the viewer's locale */
export function formatDate(value: FrTime): string {
  const date = toDate(value);
  return date ? DATE.format(date) : PLACEHOLDER;
}

/** A day and time, such as Oct 26, 2026, 2:05 PM, or with seconds to tell close events apart */
export function formatDateTime(value: FrTime, { seconds = false } = {}): string {
  const date = toDate(value);
  if (!date) {
    return PLACEHOLDER;
  }
  return (seconds ? DATE_TIME_SECONDS : DATE_TIME).format(date);
}

/** The precise instant in UTC, such as 2026-10-26 14:05:09.123 UTC, for a tooltip or a copy */
export function formatExactTime(value: FrTime): string {
  const date = toDate(value);
  return date ? date.toISOString().replace('T', ' ').replace('Z', ' UTC') : PLACEHOLDER;
}

/** How long ago, such as just now, 5m ago, 3h ago or 2d ago */
export function formatRelativeTime(value: FrTime, now: number = Date.now()): string {
  const date = toDate(value);
  if (!date) {
    return PLACEHOLDER;
  }
  const seconds = Math.max(0, Math.floor((now - date.getTime()) / 1000));
  if (seconds < 60) {
    return 'just now';
  }
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) {
    return `${minutes}m ago`;
  }
  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `${hours}h ago`;
  }
  return `${Math.floor(hours / 24)}d ago`;
}

/** A length of time in milliseconds, in its two largest units, such as 12m, 1h 5m or 2d 3h */
export function formatDuration(millis: number | null | undefined): string {
  if (isMissing(millis) || millis < 0) {
    return PLACEHOLDER;
  }
  const minutes = Math.round(millis / 60_000);
  const days = Math.floor(minutes / 1440);
  const hours = Math.floor((minutes % 1440) / 60);
  if (days > 0) {
    return `${days}d ${hours}h`;
  }
  return hours > 0 ? `${hours}h ${minutes % 60}m` : `${minutes}m`;
}

/** An age in days, in its largest units, such as 2y 3mo, 5mo or 12d */
export function formatAge(days: number | null | undefined): string {
  if (isMissing(days) || days < 0) {
    return PLACEHOLDER;
  }
  const years = Math.floor(days / 365);
  const months = Math.floor((days % 365) / 30);
  if (years > 0) {
    return months > 0 ? `${years}y ${months}mo` : `${years}y`;
  }
  return months > 0 ? `${months}mo` : `${days}d`;
}

/** A long id, address or hash cut down to its ends, such as 0x12ab…9f3e */
export function truncateMiddle<T extends string | null | undefined>(
  value: T,
  head = 6,
  tail = 4,
): T | string {
  if (!value || value.length <= head + tail + 1) {
    return value;
  }
  // slice(-0) would be the whole string
  return `${value.slice(0, head)}…${tail > 0 ? value.slice(-tail) : ''}`;
}

/** JSON indented for reading; anything that isn't JSON comes back as it was */
export function formatJson(text: string | null | undefined): string {
  if (isMissing(text)) {
    return '';
  }
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return text;
  }
}

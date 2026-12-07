import {
  formatAge,
  formatDate,
  formatDateTime,
  formatDuration,
  formatExactTime,
  formatJson,
  formatRelativeTime,
  orDash,
  PLACEHOLDER,
  truncateMiddle,
} from '../../src';

// The run is pinned to America/Los_Angeles (vitest.config.ts), west of Greenwich, where a day read
// as UTC midnight would show as the day before
const medium = (date: Date, options: Intl.DateTimeFormatOptions = {}) =>
  new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', ...options }).format(date);

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

describe('format', () => {
  it('shows a missing value as an em dash', () => {
    expect(PLACEHOLDER).toBe('—');
  });

  describe('orDash', () => {
    it.each([null, undefined, ''])('gives the placeholder for %j', (value) => {
      expect(orDash(value)).toBe('—');
    });

    it.each([0, 'Tomato', false])('keeps %j', (value) => {
      expect(orDash(value)).toBe(value);
    });
  });

  describe('formatDate', () => {
    it('reads a bare YYYY-MM-DD as that day where the viewer is, not the day before', () => {
      expect(formatDate('2026-10-26')).toBe(medium(new Date(2026, 9, 26)));
    });

    it.each([
      ['epoch millis', Date.UTC(2026, 9, 26, 20)],
      ['an ISO string', '2026-10-26T20:00:00Z'],
      ['a Date', new Date(Date.UTC(2026, 9, 26, 20))],
    ])('formats %s in the viewer’s time zone', (_, value) => {
      expect(formatDate(value)).toBe(medium(new Date(Date.UTC(2026, 9, 26, 20))));
    });

    it.each([null, undefined, '', 'not a date', '2026-13-45T00:00'])(
      'gives the placeholder for %j',
      (value) => {
        expect(formatDate(value)).toBe('—');
      },
    );
  });

  describe('formatDateTime', () => {
    const instant = Date.UTC(2026, 9, 26, 21, 5, 9);

    it('gives the day and the time to the minute', () => {
      expect(formatDateTime(instant)).toBe(medium(new Date(instant), { timeStyle: 'short' }));
    });

    it('gives the seconds too, when asked', () => {
      expect(formatDateTime(instant, { seconds: true })).toBe(
        medium(new Date(instant), { timeStyle: 'medium' }),
      );
    });

    it('gives the placeholder with no time', () => {
      expect(formatDateTime(null)).toBe('—');
    });
  });

  describe('formatExactTime', () => {
    it('gives the instant in UTC to the millisecond', () => {
      expect(formatExactTime('2026-10-26T14:05:09.123Z')).toBe('2026-10-26 14:05:09.123 UTC');
    });

    it('gives the placeholder with no time', () => {
      expect(formatExactTime(undefined)).toBe('—');
    });
  });

  describe('formatRelativeTime', () => {
    const now = Date.UTC(2026, 9, 26, 12);

    it.each([
      [0, 'just now'],
      [59_999, 'just now'],
      [-HOUR, 'just now'],
      [MINUTE, '1m ago'],
      [59 * MINUTE, '59m ago'],
      [HOUR, '1h ago'],
      [23 * HOUR + 59 * MINUTE, '23h ago'],
      [DAY, '1d ago'],
      [40 * DAY, '40d ago'],
    ])('gives %i ms before now as %s', (ago, expected) => {
      expect(formatRelativeTime(now - ago, now)).toBe(expected);
    });

    it('measures from the present by default', () => {
      expect(formatRelativeTime(Date.now() - 5 * MINUTE)).toBe('5m ago');
    });

    it('gives the placeholder with no time', () => {
      expect(formatRelativeTime('', now)).toBe('—');
    });
  });

  describe('formatDuration', () => {
    it.each([
      [0, '0m'],
      [12 * MINUTE, '12m'],
      [12 * MINUTE + 29_999, '12m'],
      [HOUR + 5 * MINUTE, '1h 5m'],
      [2 * HOUR, '2h 0m'],
      [2 * DAY + 3 * HOUR + 20 * MINUTE, '2d 3h'],
    ])('gives %i ms as %s', (millis, expected) => {
      expect(formatDuration(millis)).toBe(expected);
    });

    it.each([null, undefined, -1])('gives the placeholder for %j', (millis) => {
      expect(formatDuration(millis)).toBe('—');
    });
  });

  describe('formatAge', () => {
    it.each([
      [0, '0d'],
      [12, '12d'],
      [29, '29d'],
      [30, '1mo'],
      [150, '5mo'],
      [365, '1y'],
      [365 + 95, '1y 3mo'],
      [2 * 365 + 90, '2y 3mo'],
    ])('gives %i days as %s, months as mo so they never read as minutes', (days, expected) => {
      expect(formatAge(days)).toBe(expected);
    });

    it.each([null, undefined, -1])('gives the placeholder for %j', (days) => {
      expect(formatAge(days)).toBe('—');
    });
  });

  describe('truncateMiddle', () => {
    it('keeps the first 6 and last 4 characters by default', () => {
      expect(truncateMiddle('0x12ab34cd56ef9f3e')).toBe('0x12ab…9f3e');
    });

    it('keeps a value short enough to show whole', () => {
      expect(truncateMiddle('0x12ab-d9f3')).toBe('0x12ab-d9f3');
      expect(truncateMiddle('0x12ab-cd9f3')).toBe('0x12ab…d9f3');
    });

    it('keeps as many characters from each end as asked, none from the end given 0', () => {
      expect(truncateMiddle('abcdefghijklmnop', 3, 2)).toBe('abc…op');
      expect(truncateMiddle('abcdefghijklmnop', 3, 0)).toBe('abc…');
    });

    it.each([null, undefined, ''])('gives back %j as it was', (value) => {
      expect(truncateMiddle(value)).toBe(value);
    });
  });

  describe('formatJson', () => {
    it('indents JSON by two spaces', () => {
      expect(formatJson('{"a":1,"b":[2]}')).toBe('{\n  "a": 1,\n  "b": [\n    2\n  ]\n}');
    });

    it('gives back text that is not JSON as it was', () => {
      expect(formatJson('{oops')).toBe('{oops');
    });

    it.each([null, undefined, ''])('gives an empty string for %j', (text) => {
      expect(formatJson(text)).toBe('');
    });
  });
});

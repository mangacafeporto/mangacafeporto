import type { Locale } from '../i18n';

export interface ScheduleEvent {
  day: number;
  time?: string;
  name: Record<Locale, string>;
}

export interface MonthSchedule {
  year: number;
  month: number;
  closedDays: number[];
  events: ScheduleEvent[];
}

// Update this each month from the café's published schedule.
export const schedule: MonthSchedule = {
  year: 2026,
  month: 12,
  closedDays: [2, 9, 16, 24, 25],
  events: [
    {
      day: 6,
      time: '17:30–19:30',
      name: { en: 'Intimate Music Live', pt: 'Música ao Vivo Intimista', ja: 'アコースティックライブ' },
    },
    {
      day: 13,
      name: { en: 'Japanese Conversation Event', pt: 'Encontro de Conversação em Japonês', ja: '日本語会話イベント' },
    },
    {
      day: 27,
      name: { en: 'Japanese Bōnenkai (year-end party)', pt: 'Bōnenkai (festa de fim de ano)', ja: '忘年会' },
    },
  ],
};

export type DailySpecial = 'onigiri' | 'tamago';

export type DayStatus = { open: false } | { open: true; hours: string; special: DailySpecial };

const SUNDAY = 0;
const MONDAY = 1;
const WEDNESDAY = 3;

export function weekdayOf(year: number, month: number, day: number): number {
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

export function isScheduledMonth(year: number, month: number): boolean {
  return year === schedule.year && month === schedule.month;
}

// Inside the scheduled month, closedDays is the source of truth (the café sometimes opens on a Wednesday).
// Outside it, fall back to the regular week.
export function dayStatus(year: number, month: number, day: number): DayStatus {
  const weekday = weekdayOf(year, month, day);
  const closed = isScheduledMonth(year, month) ? schedule.closedDays.includes(day) : weekday === WEDNESDAY;
  if (closed) return { open: false };

  return {
    open: true,
    hours: weekday === MONDAY ? '13:00–20:30' : '12:00–20:30',
    special: weekday === SUNDAY || weekday === MONDAY ? 'tamago' : 'onigiri',
  };
}

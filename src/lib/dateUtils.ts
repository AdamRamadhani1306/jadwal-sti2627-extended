import type { DayKey, GreetingRule } from '@/src/types/schedule';

const JS_DAY_TO_KEY: Record<number, DayKey> = {
  0: 'minggu',
  1: 'senin',
  2: 'selasa',
  3: 'rabu',
  4: 'kamis',
  5: 'jumat',
  6: 'sabtu',
};

const DAY_LABELS: Record<DayKey, string> = {
  senin: 'Senin',
  selasa: 'Selasa',
  rabu: 'Rabu',
  kamis: 'Kamis',
  jumat: 'Jumat',
  sabtu: 'Sabtu',
  minggu: 'Minggu',
};

const MONTH_NAMES_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

export function getTodayDayKey(date: Date = new Date()): DayKey {
  return JS_DAY_TO_KEY[date.getDay()] ?? 'senin';
}

export function getDayLabel(key: DayKey): string {
  return DAY_LABELS[key] ?? key;
}

export function getTodayMMDD(date: Date = new Date()): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${month}-${day}`;
}

export function matchesGreetingDate(rule: GreetingRule, mmdd: string = getTodayMMDD()): boolean {
  if (!rule.active) return false;
  if (rule.dateMode === 'single' || !rule.endDate) {
    return rule.startDate === mmdd;
  }
  const { startDate, endDate } = rule;
  if (startDate <= endDate) {
    return mmdd >= startDate && mmdd <= endDate;
  }
  // Cross-year range (contoh: 12-28 s.d. 01-03)
  return mmdd >= startDate || mmdd <= endDate;
}

export function findActiveGreeting(rules: GreetingRule[], date: Date = new Date()): GreetingRule | null {
  const mmdd = getTodayMMDD(date);
  return rules.find((rule) => matchesGreetingDate(rule, mmdd)) ?? null;
}

export function formatMMDD(mmdd: string): string {
  const [mStr, dStr] = mmdd.split('-');
  const mIdx = Number(mStr) - 1;
  const dNum = Number(dStr);
  if (Number.isNaN(mIdx) || Number.isNaN(dNum) || mIdx < 0 || mIdx > 11) {
    return mmdd;
  }
  return `${dNum} ${MONTH_NAMES_ID[mIdx]}`;
}

export function formatGreetingRuleDate(rule: GreetingRule): string {
  if (rule.dateMode === 'range' && rule.endDate) {
    return `${formatMMDD(rule.startDate)} – ${formatMMDD(rule.endDate)}`;
  }
  return formatMMDD(rule.startDate);
}

export function formatDeadlineDisplay(value: string): string {
  if (!value) return 'Tanpa deadline';
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return value;
  const [, y, m, d] = match;
  const mIdx = Number(m) - 1;
  if (mIdx < 0 || mIdx > 11) return value;
  return `${Number(d)} ${MONTH_NAMES_ID[mIdx]} ${y}`;
}

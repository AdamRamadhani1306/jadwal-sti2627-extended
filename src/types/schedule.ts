export type ClassCode = 'A' | 'B';
export type TargetClass = ClassCode | 'ALL';
export type DayKey = 'senin' | 'selasa' | 'rabu' | 'kamis' | 'jumat' | 'sabtu' | 'minggu';
export type ExamType = 'ETS' | 'EAS';
export type GreetingTheme = 'christmas' | 'blue-violet' | 'emerald' | 'amber' | 'rose';
export type GreetingDateMode = 'single' | 'range';

export interface SessionItem {
  id: string;
  sesi: string;
  timeRange: string;
  matkul: string;
  sks: number;
  dosen: string;
  room: string;
  accentColor: string;
  isPraktikum?: boolean;
}

export interface DaySchedule {
  key: DayKey;
  label: string;
  dayNumber: number; // JS Date.getDay() -> 0 = Minggu, 1 = Senin, ..., 6 = Sabtu
  summary: string;
  dotGradient: string;
  sessions: SessionItem[];
}

export interface ClassSchedule {
  code: ClassCode;
  name: string;
  heroDesc: string;
  totalDays: number;
  totalCourses: number;
  totalLecturers: number;
  days: DaySchedule[];
}

export interface TaskItem {
  id: string;
  targetClass: TargetClass;
  day: DayKey;
  dateLabel?: string; // Opsional tanggal spesifik (mis. "2026-10-12")
  matkul: string;
  title: string;
  deadline: string; // Format YYYY-MM-DD atau teks ringkas
  notes?: string;
  completed: boolean;
  createdAt: string;
}

export interface ExamAnnouncement {
  id: string;
  type: ExamType;
  targetClass: TargetClass;
  title: string;
  dateRange: string;
  location: string;
  notes: string;
  active: boolean;
  updatedAt: string;
}

export interface GreetingRule {
  id: string;
  eventName: string;
  dateMode: GreetingDateMode;
  startDate: string; // Format MM-DD (mis. "12-25")
  endDate?: string; // Format MM-DD untuk rentang
  headline: string;
  message: string;
  subMessage?: string;
  theme: GreetingTheme;
  active: boolean;
}

export interface AppDynamicData {
  version: number;
  updatedAt: string;
  tasks: TaskItem[];
  announcements: ExamAnnouncement[];
  greetings: GreetingRule[];
}

export interface InfoNote {
  id: string;
  title: string;
  body: string;
  highlight?: string;
  whatsapp?: string;
  iconKey: 'pin' | 'lab' | 'check' | 'clock' | 'bell' | 'phone' | 'shield';
}

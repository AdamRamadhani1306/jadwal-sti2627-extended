import defaultDataRaw from '@/src/data/defaultData.json';
import { ADMIN_STORAGE_KEY } from '@/src/config/admin';
import type {
  AppDynamicData,
  DayKey,
  ExamAnnouncement,
  GreetingRule,
  GreetingTheme,
  TargetClass,
  TaskItem,
} from '@/src/types/schedule';

const VALID_CLASSES: TargetClass[] = ['A', 'B', 'ALL'];
const VALID_DAYS: DayKey[] = ['senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu', 'minggu'];
const VALID_THEMES: GreetingTheme[] = ['christmas', 'blue-violet', 'emerald', 'amber', 'rose'];

export function getDefaultDynamicData(): AppDynamicData {
  return JSON.parse(JSON.stringify(defaultDataRaw)) as AppDynamicData;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isMMDD(value: unknown): value is string {
  return typeof value === 'string' && /^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(value);
}

export function validateDynamicData(input: unknown): AppDynamicData {
  if (!isRecord(input)) {
    throw new Error('Format JSON harus berupa objek utama.');
  }

  if (!Array.isArray(input.tasks) || !Array.isArray(input.announcements) || !Array.isArray(input.greetings)) {
    throw new Error('JSON wajib memiliki array "tasks", "announcements", dan "greetings".');
  }

  const tasks: TaskItem[] = input.tasks.map((item, idx) => {
    if (!isRecord(item)) throw new Error(`Tugas indeks ${idx} tidak valid.`);
    if (typeof item.title !== 'string' || !item.title.trim()) {
      throw new Error(`Tugas indeks ${idx} wajib memiliki judul.`);
    }
    const targetClass = VALID_CLASSES.includes(item.targetClass as TargetClass)
      ? (item.targetClass as TargetClass)
      : 'ALL';
    const day = VALID_DAYS.includes(item.day as DayKey) ? (item.day as DayKey) : 'senin';
    return {
      id: typeof item.id === 'string' && item.id.trim() ? item.id : `task-${Date.now()}-${idx}`,
      targetClass,
      day,
      dateLabel: typeof item.dateLabel === 'string' ? item.dateLabel : undefined,
      matkul: typeof item.matkul === 'string' && item.matkul.trim() ? item.matkul : 'Umum',
      title: item.title.trim(),
      deadline: typeof item.deadline === 'string' ? item.deadline : '',
      notes: typeof item.notes === 'string' ? item.notes : undefined,
      completed: Boolean(item.completed),
      createdAt: typeof item.createdAt === 'string' ? item.createdAt : new Date().toISOString(),
    };
  });

  const announcements: ExamAnnouncement[] = input.announcements.map((item, idx) => {
    if (!isRecord(item)) throw new Error(`Pengumuman indeks ${idx} tidak valid.`);
    if (typeof item.title !== 'string' || !item.title.trim()) {
      throw new Error(`Pengumuman indeks ${idx} wajib memiliki judul.`);
    }
    const type = item.type === 'EAS' ? 'EAS' : 'ETS';
    const targetClass = VALID_CLASSES.includes(item.targetClass as TargetClass)
      ? (item.targetClass as TargetClass)
      : 'ALL';
    return {
      id: typeof item.id === 'string' && item.id.trim() ? item.id : `ann-${Date.now()}-${idx}`,
      type,
      targetClass,
      title: item.title.trim(),
      dateRange: typeof item.dateRange === 'string' ? item.dateRange : '',
      location: typeof item.location === 'string' ? item.location : '',
      notes: typeof item.notes === 'string' ? item.notes : '',
      active: item.active !== false,
      updatedAt: typeof item.updatedAt === 'string' ? item.updatedAt : new Date().toISOString(),
    };
  });

  const greetings: GreetingRule[] = input.greetings.map((item, idx) => {
    if (!isRecord(item)) throw new Error(`Ucapan indeks ${idx} tidak valid.`);
    if (typeof item.eventName !== 'string' || !item.eventName.trim()) {
      throw new Error(`Ucapan indeks ${idx} wajib memiliki nama event.`);
    }
    if (!isMMDD(item.startDate)) {
      throw new Error(`Ucapan "${item.eventName}" memiliki startDate tidak valid (gunakan MM-DD).`);
    }
    const dateMode = item.dateMode === 'range' ? 'range' : 'single';
    const endDate = dateMode === 'range' && isMMDD(item.endDate) ? item.endDate : undefined;
    const theme = VALID_THEMES.includes(item.theme as GreetingTheme)
      ? (item.theme as GreetingTheme)
      : 'blue-violet';
    return {
      id: typeof item.id === 'string' && item.id.trim() ? item.id : `greet-${Date.now()}-${idx}`,
      eventName: item.eventName.trim(),
      dateMode,
      startDate: item.startDate,
      endDate,
      headline: typeof item.headline === 'string' && item.headline.trim() ? item.headline.trim() : item.eventName.trim(),
      message: typeof item.message === 'string' ? item.message : '',
      subMessage: typeof item.subMessage === 'string' ? item.subMessage : undefined,
      theme,
      active: item.active !== false,
    };
  });

  return {
    version: typeof input.version === 'number' ? input.version : 1,
    updatedAt: typeof input.updatedAt === 'string' ? input.updatedAt : new Date().toISOString(),
    tasks,
    announcements,
    greetings,
  };
}

export function loadDynamicData(): AppDynamicData {
  try {
    const raw = window.localStorage.getItem(ADMIN_STORAGE_KEY);
    if (!raw) return getDefaultDynamicData();
    const parsed = JSON.parse(raw);
    return validateDynamicData(parsed);
  } catch {
    return getDefaultDynamicData();
  }
}

export function saveDynamicData(data: AppDynamicData): void {
  try {
    window.localStorage.setItem(
      ADMIN_STORAGE_KEY,
      JSON.stringify({ ...data, updatedAt: new Date().toISOString() })
    );
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetDynamicData(): AppDynamicData {
  const fresh = getDefaultDynamicData();
  try {
    window.localStorage.removeItem(ADMIN_STORAGE_KEY);
  } catch {
    // Ignore storage errors gracefully
  }
  return fresh;
}

export function exportDynamicDataJson(data: AppDynamicData): void {
  const payload = JSON.stringify(
    {
      ...data,
      updatedAt: new Date().toISOString(),
    },
    null,
    2
  );
  const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'defaultData.json';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

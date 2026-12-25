import { useRef, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import {
  X,
  Lock,
  Unlock,
  Download,
  Upload,
  RotateCcw,
  Trash2,
  Pencil,
  Eye,
  Plus,
  CheckSquare,
  Square,
  AlertTriangle,
} from 'lucide-react';
import { ADMIN_PIN } from '@/src/config/admin';
import { ALL_COURSES, ALL_DAYS } from '@/src/data/scheduleData';
import { formatDeadlineDisplay, formatGreetingRuleDate, getDayLabel } from '@/src/lib/dateUtils';
import type {
  AppDynamicData,
  DayKey,
  ExamAnnouncement,
  ExamType,
  GreetingDateMode,
  GreetingRule,
  GreetingTheme,
  TargetClass,
  TaskItem,
} from '@/src/types/schedule';

export type AdminTab = 'tasks' | 'announcements' | 'greetings';

interface AdminModalProps {
  isOpen: boolean;
  isUnlocked: boolean;
  initialTab: AdminTab;
  data: AppDynamicData;
  onClose: () => void;
  onUnlock: () => void;
  onLock: () => void;
  onChangeData: (next: AppDynamicData, toastMessage?: string) => void;
  onExportJson: () => void;
  onImportJson: (rawJson: string) => void;
  onResetDefault: () => void;
  onPreviewGreeting: (rule: GreetingRule) => void;
}

const INPUT_CLASS =
  'w-full rounded-lg border border-white/15 bg-[#020617]/80 px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-[#5b8cff] focus:outline-none focus:ring-1 focus:ring-[#5b8cff]';
const LABEL_CLASS = 'mb-1 block text-[11px] font-medium text-slate-300';

export function AdminModal({
  isOpen,
  isUnlocked,
  initialTab,
  data,
  onClose,
  onUnlock,
  onLock,
  onChangeData,
  onExportJson,
  onImportJson,
  onResetDefault,
  onPreviewGreeting,
}: AdminModalProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Sync tab when parent requests opening directly to a specific section
  const [lastInitialTab, setLastInitialTab] = useState<AdminTab>(initialTab);
  if (initialTab !== lastInitialTab) {
    setLastInitialTab(initialTab);
    setActiveTab(initialTab);
  }

  // Task form state
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [taskClass, setTaskClass] = useState<TargetClass>('A');
  const [taskDay, setTaskDay] = useState<DayKey>('senin');
  const [taskMatkul, setTaskMatkul] = useState<string>(ALL_COURSES[0]);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDeadline, setTaskDeadline] = useState('');
  const [taskNotes, setTaskNotes] = useState('');
  const [taskCompleted, setTaskCompleted] = useState(false);

  // Announcement form state
  const [editingAnnId, setEditingAnnId] = useState<string | null>(null);
  const [annType, setAnnType] = useState<ExamType>('ETS');
  const [annClass, setAnnClass] = useState<TargetClass>('ALL');
  const [annTitle, setAnnTitle] = useState('');
  const [annDateRange, setAnnDateRange] = useState('');
  const [annLocation, setAnnLocation] = useState('');
  const [annNotes, setAnnNotes] = useState('');
  const [annActive, setAnnActive] = useState(true);

  // Greeting form state
  const [editingGreetId, setEditingGreetId] = useState<string | null>(null);
  const [greetEventName, setGreetEventName] = useState('');
  const [greetDateMode, setGreetDateMode] = useState<GreetingDateMode>('single');
  const [greetStartDate, setGreetStartDate] = useState('12-25');
  const [greetEndDate, setGreetEndDate] = useState('');
  const [greetHeadline, setGreetHeadline] = useState('');
  const [greetMessage, setGreetMessage] = useState('');
  const [greetSubMessage, setGreetSubMessage] = useState('');
  const [greetTheme, setGreetTheme] = useState<GreetingTheme>('christmas');
  const [greetActive, setGreetActive] = useState(true);
  const [greetError, setGreetError] = useState('');

  if (!isOpen) return null;

  const handlePinSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (pinInput.trim() === ADMIN_PIN) {
      setPinError('');
      setPinInput('');
      onUnlock();
    } else {
      setPinError('PIN tidak cocok. Silakan coba lagi.');
    }
  };

  const resetTaskForm = () => {
    setEditingTaskId(null);
    setTaskClass('A');
    setTaskDay('senin');
    setTaskMatkul(ALL_COURSES[0]);
    setTaskTitle('');
    setTaskDeadline('');
    setTaskNotes('');
    setTaskCompleted(false);
  };

  const handleSaveTask = (event: FormEvent) => {
    event.preventDefault();
    if (!taskTitle.trim()) return;
    const now = new Date().toISOString();
    const item: TaskItem = {
      id: editingTaskId ?? `task-${Date.now()}`,
      targetClass: taskClass,
      day: taskDay,
      matkul: taskMatkul,
      title: taskTitle.trim(),
      deadline: taskDeadline.trim(),
      notes: taskNotes.trim() || undefined,
      completed: taskCompleted,
      createdAt: now,
    };
    const nextTasks = editingTaskId
      ? data.tasks.map((t) => (t.id === editingTaskId ? item : t))
      : [item, ...data.tasks];

    onChangeData(
      { ...data, tasks: nextTasks },
      editingTaskId ? 'Tugas berhasil diperbarui.' : 'Tugas baru ditambahkan.'
    );
    resetTaskForm();
  };

  const startEditTask = (task: TaskItem) => {
    setEditingTaskId(task.id);
    setTaskClass(task.targetClass);
    setTaskDay(task.day);
    setTaskMatkul(task.matkul);
    setTaskTitle(task.title);
    setTaskDeadline(task.deadline);
    setTaskNotes(task.notes ?? '');
    setTaskCompleted(task.completed);
  };

  const resetAnnForm = () => {
    setEditingAnnId(null);
    setAnnType('ETS');
    setAnnClass('ALL');
    setAnnTitle('');
    setAnnDateRange('');
    setAnnLocation('');
    setAnnNotes('');
    setAnnActive(true);
  };

  const handleSaveAnn = (event: FormEvent) => {
    event.preventDefault();
    if (!annTitle.trim()) return;
    const item: ExamAnnouncement = {
      id: editingAnnId ?? `ann-${Date.now()}`,
      type: annType,
      targetClass: annClass,
      title: annTitle.trim(),
      dateRange: annDateRange.trim(),
      location: annLocation.trim(),
      notes: annNotes.trim(),
      active: annActive,
      updatedAt: new Date().toISOString(),
    };
    const nextAnns = editingAnnId
      ? data.announcements.map((a) => (a.id === editingAnnId ? item : a))
      : [item, ...data.announcements];

    onChangeData(
      { ...data, announcements: nextAnns },
      editingAnnId ? 'Pemberitahuan ujian diperbarui.' : 'Pemberitahuan ujian ditambahkan.'
    );
    resetAnnForm();
  };

  const startEditAnn = (item: ExamAnnouncement) => {
    setEditingAnnId(item.id);
    setAnnType(item.type);
    setAnnClass(item.targetClass);
    setAnnTitle(item.title);
    setAnnDateRange(item.dateRange);
    setAnnLocation(item.location);
    setAnnNotes(item.notes);
    setAnnActive(item.active);
  };

  const resetGreetForm = () => {
    setEditingGreetId(null);
    setGreetEventName('');
    setGreetDateMode('single');
    setGreetStartDate('12-25');
    setGreetEndDate('');
    setGreetHeadline('');
    setGreetMessage('');
    setGreetSubMessage('');
    setGreetTheme('christmas');
    setGreetActive(true);
    setGreetError('');
  };

  const isMMDD = (value: string) => /^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(value.trim());

  const handleSaveGreet = (event: FormEvent) => {
    event.preventDefault();
    if (!greetEventName.trim()) {
      setGreetError('Nama event wajib diisi.');
      return;
    }
    if (!isMMDD(greetStartDate)) {
      setGreetError('Tanggal mulai harus berformat MM-DD (contoh: 12-25).');
      return;
    }
    if (greetDateMode === 'range' && !isMMDD(greetEndDate)) {
      setGreetError('Tanggal akhir rentang harus berformat MM-DD (contoh: 01-02).');
      return;
    }
    setGreetError('');

    const item: GreetingRule = {
      id: editingGreetId ?? `greet-${Date.now()}`,
      eventName: greetEventName.trim(),
      dateMode: greetDateMode,
      startDate: greetStartDate.trim(),
      endDate: greetDateMode === 'range' ? greetEndDate.trim() : undefined,
      headline: greetHeadline.trim() || greetEventName.trim(),
      message: greetMessage.trim(),
      subMessage: greetSubMessage.trim() || undefined,
      theme: greetTheme,
      active: greetActive,
    };
    const nextGreetings = editingGreetId
      ? data.greetings.map((g) => (g.id === editingGreetId ? item : g))
      : [item, ...data.greetings];

    onChangeData(
      { ...data, greetings: nextGreetings },
      editingGreetId ? 'Aturan ucapan diperbarui.' : 'Aturan ucapan baru ditambahkan.'
    );
    resetGreetForm();
  };

  const startEditGreet = (rule: GreetingRule) => {
    setEditingGreetId(rule.id);
    setGreetEventName(rule.eventName);
    setGreetDateMode(rule.dateMode);
    setGreetStartDate(rule.startDate);
    setGreetEndDate(rule.endDate ?? '');
    setGreetHeadline(rule.headline);
    setGreetMessage(rule.message);
    setGreetSubMessage(rule.subMessage ?? '');
    setGreetTheme(rule.theme);
    setGreetActive(rule.active);
    setGreetError('');
  };

  const handleFileImport = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      onImportJson(content);
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#020617]/82 p-3 backdrop-blur-sm sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#080f1f] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#5b8cff]/30 bg-[#5b8cff]/15 text-[#7aa2ff]">
              {isUnlocked ? (
                <Unlock className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Lock className="h-4 w-4" aria-hidden="true" />
              )}
            </div>
            <div className="min-w-0">
              <h2
                id="admin-modal-title"
                className="text-base font-bold text-white truncate"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Mode Admin
              </h2>
              <p className="text-[11px] text-slate-400 truncate">
                Kelola Tugas Harian, Pemberitahuan ETS/EAS, dan Ucapan Event
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {isUnlocked && (
              <button
                type="button"
                onClick={onLock}
                className="min-h-[36px] rounded-lg border border-white/10 bg-white/5 px-3 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white whitespace-nowrap"
              >
                Kunci
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup Mode Admin"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {!isUnlocked ? (
          /* PIN Lock View */
          <div className="p-6 sm:p-8">
            <div className="mx-auto max-w-md">
              <div className="mb-5 rounded-xl border border-amber-400/25 bg-amber-500/[0.08] p-4 text-xs leading-relaxed text-amber-100/90">
                <p className="flex items-center gap-2 font-semibold text-amber-200">
                  <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Proteksi UI Statis (Client-Side)</span>
                </p>
                <p className="mt-1.5 text-amber-100/80">
                  PIN ini hanya mengunci tampilan editor di sisi klien, bukan autentikasi server. Perubahan disimpan otomatis di <code className="rounded bg-black/30 px-1 py-0.5 text-[11px]">localStorage</code> browser ini. Gunakan fitur <strong>Export JSON</strong> lalu commit ke repository GitHub untuk memperbarui data bagi seluruh pengunjung.
                </p>
              </div>

              <form onSubmit={handlePinSubmit} className="space-y-4">
                <div>
                  <label htmlFor="admin-pin-input" className={LABEL_CLASS}>
                    Masukkan PIN Admin
                  </label>
                  <input
                    id="admin-pin-input"
                    type="password"
                    inputMode="numeric"
                    autoFocus
                    value={pinInput}
                    onChange={(e) => {
                      setPinInput(e.target.value);
                      if (pinError) setPinError('');
                    }}
                    placeholder="Contoh default: 2026"
                    className={INPUT_CLASS}
                  />
                  {pinError && <p className="mt-1.5 text-xs text-rose-300">{pinError}</p>}
                  <p className="mt-2 text-[11px] text-slate-400">
                    PIN dapat diubah melalui environment variable <code className="text-slate-300">VITE_ADMIN_PIN</code> atau file <code className="text-slate-300">src/config/admin.ts</code>.
                  </p>
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#5b8cff] to-[#6d28d9] px-4 py-2 text-xs font-semibold text-white transition-all hover:brightness-110 active:scale-[0.99]"
                >
                  <Unlock className="h-4 w-4" aria-hidden="true" />
                  <span>Buka Mode Admin</span>
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* Unlocked CRUD Panel */
          <>
            {/* Top Utility Bar */}
            <div className="flex flex-col gap-3 border-b border-white/10 bg-white/[0.02] px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="inline-flex rounded-lg border border-white/10 bg-[#020617]/60 p-1" role="tablist" aria-label="Kategori data admin">
                {(
                  [
                    { id: 'tasks', label: `Tugas (${data.tasks.length})` },
                    { id: 'announcements', label: `ETS/EAS (${data.announcements.length})` },
                    { id: 'greetings', label: `Ucapan (${data.greetings.length})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[34px] rounded-md px-3 text-xs font-semibold whitespace-nowrap tabular-nums transition-colors ${
                      activeTab === tab.id
                        ? 'bg-[#5b8cff]/25 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleFileImport}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={onExportJson}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-medium text-slate-100 transition-colors hover:border-[#5b8cff]/50 hover:bg-[#5b8cff]/15 whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Export JSON</span>
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-medium text-slate-100 transition-colors hover:border-[#5b8cff]/50 hover:bg-[#5b8cff]/15 whitespace-nowrap"
                >
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Import JSON</span>
                </button>
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-rose-400/25 bg-rose-500/10 px-3 text-xs font-medium text-rose-200 transition-colors hover:bg-rose-500/20 whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset Default</span>
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/40 bg-rose-950/80 px-2.5 py-1 text-[11px] text-rose-100">
                    <span>Yakin reset?</span>
                    <button
                      type="button"
                      onClick={() => {
                        onResetDefault();
                        setConfirmReset(false);
                        resetTaskForm();
                        resetAnnForm();
                        resetGreetForm();
                      }}
                      className="rounded bg-rose-600 px-2 py-1 font-semibold text-white hover:bg-rose-500"
                    >
                      Ya
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="rounded bg-white/10 px-2 py-1 text-slate-200 hover:bg-white/20"
                    >
                      Batal
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              <p className="text-[11px] text-slate-400">
                Proteksi UI statis sisi klien · Semua perubahan otomatis tersimpan ke <code className="text-slate-300">localStorage</code>. Klik <strong>Export JSON</strong> lalu ganti file <code className="text-slate-300">src/data/defaultData.json</code> sebelum push ke GitHub/Vercel.
              </p>

              {/* TAB: TASKS */}
              {activeTab === 'tasks' && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <form
                    onSubmit={handleSaveTask}
                    className="space-y-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 lg:col-span-5"
                  >
                    <h3 className="text-sm font-semibold text-white">
                      {editingTaskId ? 'Edit Tugas' : 'Tambah Tugas Baru'}
                    </h3>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className={LABEL_CLASS} htmlFor="task-class">Kelas</label>
                        <select
                          id="task-class"
                          value={taskClass}
                          onChange={(e) => setTaskClass(e.target.value as TargetClass)}
                          className={INPUT_CLASS}
                        >
                          <option value="A">Kelas A</option>
                          <option value="B">Kelas B</option>
                          <option value="ALL">Semua Kelas</option>
                        </select>
                      </div>
                      <div>
                        <label className={LABEL_CLASS} htmlFor="task-day">Hari</label>
                        <select
                          id="task-day"
                          value={taskDay}
                          onChange={(e) => setTaskDay(e.target.value as DayKey)}
                          className={INPUT_CLASS}
                        >
                          {ALL_DAYS.map((d) => (
                            <option key={d.key} value={d.key}>
                              {d.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className={LABEL_CLASS} htmlFor="task-matkul">Mata Kuliah</label>
                      <select
                        id="task-matkul"
                        value={taskMatkul}
                        onChange={(e) => setTaskMatkul(e.target.value)}
                        className={INPUT_CLASS}
                      >
                        {ALL_COURSES.map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className={LABEL_CLASS} htmlFor="task-title">Judul Tugas</label>
                      <input
                        id="task-title"
                        type="text"
                        required
                        value={taskTitle}
                        onChange={(e) => setTaskTitle(e.target.value)}
                        placeholder="Contoh: Resume Bab 3 Normalisasi"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label className={LABEL_CLASS} htmlFor="task-deadline">Deadline</label>
                      <input
                        id="task-deadline"
                        type="date"
                        value={taskDeadline}
                        onChange={(e) => setTaskDeadline(e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label className={LABEL_CLASS} htmlFor="task-notes">Catatan (Opsional)</label>
                      <textarea
                        id="task-notes"
                        rows={2}
                        value={taskNotes}
                        onChange={(e) => setTaskNotes(e.target.value)}
                        placeholder="Format PDF, dikumpulkan di grup..."
                        className={INPUT_CLASS}
                      />
                    </div>

                    <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-300">
                      <input
                        type="checkbox"
                        checked={taskCompleted}
                        onChange={(e) => setTaskCompleted(e.target.checked)}
                        className="rounded border-white/20 bg-transparent"
                      />
                      <span>Tandai sudah selesai</span>
                    </label>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="submit"
                        className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#5b8cff] px-3 text-xs font-semibold text-[#020617] transition-colors hover:bg-[#7aa2ff]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{editingTaskId ? 'Simpan Perubahan' : 'Simpan Tugas'}</span>
                      </button>
                      {editingTaskId && (
                        <button
                          type="button"
                          onClick={resetTaskForm}
                          className="min-h-[38px] rounded-lg border border-white/15 px-3 text-xs text-slate-300 hover:bg-white/10"
                        >
                          Batal
                        </button>
                      )}
                    </div>
                  </form>

                  <div className="space-y-3 lg:col-span-7">
                    <h3 className="text-sm font-semibold text-white">Daftar Tugas ({data.tasks.length})</h3>
                    {data.tasks.length === 0 ? (
                      <p className="rounded-xl border border-dashed border-white/15 p-5 text-xs text-slate-400">
                        Belum ada tugas tersimpan. Tambahkan tugas pertama melalui formulir di samping.
                      </p>
                    ) : (
                      data.tasks.map((task) => (
                        <div
                          key={task.id}
                          className="flex items-start justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <button
                              type="button"
                              onClick={() =>
                                onChangeData({
                                  ...data,
                                  tasks: data.tasks.map((t) =>
                                    t.id === task.id ? { ...t, completed: !t.completed } : t
                                  ),
                                })
                              }
                              aria-label="Ubah status selesai"
                              className="mt-0.5 text-slate-300 hover:text-white"
                            >
                              {task.completed ? (
                                <CheckSquare className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                              ) : (
                                <Square className="h-4 w-4 text-slate-500" aria-hidden="true" />
                              )}
                            </button>
                            <div className="min-w-0">
                              <p className={`text-xs font-semibold ${task.completed ? 'line-through text-slate-400' : 'text-white'}`}>
                                {task.title}
                              </p>
                              <p className="mt-1 text-[11px] text-slate-400 tabular-nums">
                                {task.targetClass === 'ALL' ? 'Semua Kelas' : `Kelas ${task.targetClass}`} · {getDayLabel(task.day)} · {task.matkul} · {formatDeadlineDisplay(task.deadline)}
                              </p>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-1">
                            <button
                              type="button"
                              onClick={() => startEditTask(task)}
                              aria-label={`Edit ${task.title}`}
                              className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white"
                            >
                              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onChangeData(
                                  { ...data, tasks: data.tasks.filter((t) => t.id !== task.id) },
                                  'Tugas dihapus.'
                                )
                              }
                              aria-label={`Hapus ${task.title}`}
                              className="rounded-lg p-2 text-slate-400 hover:bg-rose-500/20 hover:text-rose-200"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* TAB: ANNOUNCEMENTS */}
              {activeTab === 'announcements' && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <form
                    onSubmit={handleSaveAnn}
                    className="space-y-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 lg:col-span-5"
                  >
                    <h3 className="text-sm font-semibold text-white">
                      {editingAnnId ? 'Edit Pemberitahuan Ujian' : 'Tambah Pemberitahuan ETS/EAS'}
                    </h3>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className={LABEL_CLASS} htmlFor="ann-type">Jenis</label>
                        <select
                          id="ann-type"
                          value={annType}
                          onChange={(e) => setAnnType(e.target.value as ExamType)}
                          className={INPUT_CLASS}
                        >
                          <option value="ETS">ETS</option>
                          <option value="EAS">EAS</option>
                        </select>
                      </div>
                      <div>
                        <label className={LABEL_CLASS} htmlFor="ann-class">Target Kelas</label>
                        <select
                          id="ann-class"
                          value={annClass}
                          onChange={(e) => setAnnClass(e.target.value as TargetClass)}
                          className={INPUT_CLASS}
                        >
                          <option value="ALL">Semua Kelas</option>
                          <option value="A">Kelas A</option>
                          <option value="B">Kelas B</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className={LABEL_CLASS} htmlFor="ann-title">Judul Pemberitahuan</label>
                      <input
                        id="ann-title"
                        type="text"
                        required
                        value={annTitle}
                        onChange={(e) => setAnnTitle(e.target.value)}
                        placeholder="Contoh: Jadwal ETS Gasal 2026/2027"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label className={LABEL_CLASS} htmlFor="ann-date">Tanggal / Periode</label>
                      <input
                        id="ann-date"
                        type="text"
                        value={annDateRange}
                        onChange={(e) => setAnnDateRange(e.target.value)}
                        placeholder="Contoh: 12 – 17 Oktober 2026"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label className={LABEL_CLASS} htmlFor="ann-loc">Ruang / Lokasi</label>
                      <input
                        id="ann-loc"
                        type="text"
                        value={annLocation}
                        onChange={(e) => setAnnLocation(e.target.value)}
                        placeholder="Contoh: Ruang 207–209 & Lab. Komputer"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label className={LABEL_CLASS} htmlFor="ann-notes">Catatan</label>
                      <textarea
                        id="ann-notes"
                        rows={2}
                        value={annNotes}
                        onChange={(e) => setAnnNotes(e.target.value)}
                        placeholder="Bawa kartu ujian dan KTM..."
                        className={INPUT_CLASS}
                      />
                    </div>

                    <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-300">
                      <input
                        type="checkbox"
                        checked={annActive}
                        onChange={(e) => setAnnActive(e.target.checked)}
                        className="rounded border-white/20 bg-transparent"
                      />
                      <span>Aktif (tampilkan ke mahasiswa)</span>
                    </label>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="submit"
                        className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#5b8cff] px-3 text-xs font-semibold text-[#020617] transition-colors hover:bg-[#7aa2ff]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{editingAnnId ? 'Simpan Perubahan' : 'Simpan Pengumuman'}</span>
                      </button>
                      {editingAnnId && (
                        <button
                          type="button"
                          onClick={resetAnnForm}
                          className="min-h-[38px] rounded-lg border border-white/15 px-3 text-xs text-slate-300 hover:bg-white/10"
                        >
                          Batal
                        </button>
                      )}
                    </div>
                  </form>

                  <div className="space-y-3 lg:col-span-7">
                    <h3 className="text-sm font-semibold text-white">
                      Daftar Pengumuman ({data.announcements.length})
                    </h3>
                    {data.announcements.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                            <span className={item.type === 'EAS' ? 'text-violet-300 font-semibold' : 'text-[#7aa2ff] font-semibold'}>
                              {item.type}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{item.targetClass === 'ALL' ? 'Semua Kelas' : `Kelas ${item.targetClass}`}</span>
                            <span aria-hidden="true">·</span>
                            <span className={item.active ? 'text-emerald-300' : 'text-slate-500'}>
                              {item.active ? 'Aktif' : 'Nonaktif'}
                            </span>
                          </div>
                          <p className="mt-1 text-xs font-semibold text-white">{item.title}</p>
                          {item.dateRange && (
                            <p className="mt-0.5 text-[11px] text-slate-400">{item.dateRange}</p>
                          )}
                        </div>

                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              onChangeData(
                                {
                                  ...data,
                                  announcements: data.announcements.map((a) =>
                                    a.id === item.id ? { ...a, active: !a.active } : a
                                  ),
                                },
                                item.active ? 'Pengumuman dinonaktifkan.' : 'Pengumuman diaktifkan.'
                              )
                            }
                            className="rounded-lg px-2 py-1.5 text-[11px] font-medium text-slate-300 hover:bg-white/10 hover:text-white"
                          >
                            {item.active ? 'Nonaktifkan' : 'Aktifkan'}
                          </button>
                          <button
                            type="button"
                            onClick={() => startEditAnn(item)}
                            aria-label={`Edit ${item.title}`}
                            className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onChangeData(
                                {
                                  ...data,
                                  announcements: data.announcements.filter((a) => a.id !== item.id),
                                },
                                'Pengumuman dihapus.'
                              )
                            }
                            aria-label={`Hapus ${item.title}`}
                            className="rounded-lg p-2 text-slate-400 hover:bg-rose-500/20 hover:text-rose-200"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB: GREETINGS */}
              {activeTab === 'greetings' && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <form
                    onSubmit={handleSaveGreet}
                    className="space-y-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 lg:col-span-5"
                  >
                    <h3 className="text-sm font-semibold text-white">
                      {editingGreetId ? 'Edit Aturan Ucapan' : 'Tambah Ucapan Tanggal Tertentu'}
                    </h3>

                    <div>
                      <label className={LABEL_CLASS} htmlFor="greet-event">Nama Event</label>
                      <input
                        id="greet-event"
                        type="text"
                        required
                        value={greetEventName}
                        onChange={(e) => setGreetEventName(e.target.value)}
                        placeholder="Contoh: Selamat Natal"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className={LABEL_CLASS} htmlFor="greet-mode">Mode Tanggal</label>
                        <select
                          id="greet-mode"
                          value={greetDateMode}
                          onChange={(e) => setGreetDateMode(e.target.value as GreetingDateMode)}
                          className={INPUT_CLASS}
                        >
                          <option value="single">Tanggal Tunggal</option>
                          <option value="range">Rentang Tanggal</option>
                        </select>
                      </div>
                      <div>
                        <label className={LABEL_CLASS} htmlFor="greet-theme">Tema Aksen</label>
                        <select
                          id="greet-theme"
                          value={greetTheme}
                          onChange={(e) => setGreetTheme(e.target.value as GreetingTheme)}
                          className={INPUT_CLASS}
                        >
                          <option value="christmas">Natal (Rose &amp; Emerald)</option>
                          <option value="blue-violet">STI (Blue &amp; Violet)</option>
                          <option value="emerald">Emerald</option>
                          <option value="amber">Amber Gold</option>
                          <option value="rose">Rose Violet</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className={LABEL_CLASS} htmlFor="greet-start">
                          {greetDateMode === 'range' ? 'Mulai (MM-DD)' : 'Tanggal (MM-DD)'}
                        </label>
                        <input
                          id="greet-start"
                          type="text"
                          value={greetStartDate}
                          onChange={(e) => setGreetStartDate(e.target.value)}
                          placeholder="12-25"
                          className={`${INPUT_CLASS} tabular-nums`}
                        />
                      </div>
                      {greetDateMode === 'range' && (
                        <div>
                          <label className={LABEL_CLASS} htmlFor="greet-end">Selesai (MM-DD)</label>
                          <input
                            id="greet-end"
                            type="text"
                            value={greetEndDate}
                            onChange={(e) => setGreetEndDate(e.target.value)}
                            placeholder="01-02"
                            className={`${INPUT_CLASS} tabular-nums`}
                          />
                        </div>
                      )}
                    </div>

                    <div>
                      <label className={LABEL_CLASS} htmlFor="greet-headline">Judul Ucapan</label>
                      <input
                        id="greet-headline"
                        type="text"
                        value={greetHeadline}
                        onChange={(e) => setGreetHeadline(e.target.value)}
                        placeholder="Selamat Hari Raya Natal"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label className={LABEL_CLASS} htmlFor="greet-message">Pesan Ucapan</label>
                      <textarea
                        id="greet-message"
                        rows={3}
                        value={greetMessage}
                        onChange={(e) => setGreetMessage(e.target.value)}
                        placeholder="Tulis ucapan hangat untuk sivitas akademika STI..."
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label className={LABEL_CLASS} htmlFor="greet-sub">Keterangan Tambahan (Opsional)</label>
                      <input
                        id="greet-sub"
                        type="text"
                        value={greetSubMessage}
                        onChange={(e) => setGreetSubMessage(e.target.value)}
                        placeholder="25 Desember · Prodi STI Angkatan 2025"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-300">
                      <input
                        type="checkbox"
                        checked={greetActive}
                        onChange={(e) => setGreetActive(e.target.checked)}
                        className="rounded border-white/20 bg-transparent"
                      />
                      <span>Aktifkan aturan otomatis saat tanggal cocok</span>
                    </label>

                    {greetError && <p className="text-xs text-rose-300">{greetError}</p>}

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="submit"
                        className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#5b8cff] px-3 text-xs font-semibold text-[#020617] transition-colors hover:bg-[#7aa2ff]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{editingGreetId ? 'Simpan Perubahan' : 'Simpan Ucapan'}</span>
                      </button>
                      {editingGreetId && (
                        <button
                          type="button"
                          onClick={resetGreetForm}
                          className="min-h-[38px] rounded-lg border border-white/15 px-3 text-xs text-slate-300 hover:bg-white/10"
                        >
                          Batal
                        </button>
                      )}
                    </div>
                  </form>

                  <div className="space-y-3 lg:col-span-7">
                    <h3 className="text-sm font-semibold text-white">
                      Daftar Aturan Ucapan ({data.greetings.length})
                    </h3>
                    {data.greetings.map((rule) => (
                      <div
                        key={rule.id}
                        className="flex items-start justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400 tabular-nums">
                            <span className="font-semibold text-[#7aa2ff]">
                              {formatGreetingRuleDate(rule)}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{rule.theme}</span>
                            <span aria-hidden="true">·</span>
                            <span className={rule.active ? 'text-emerald-300' : 'text-slate-500'}>
                              {rule.active ? 'Aktif' : 'Nonaktif'}
                            </span>
                          </div>
                          <p className="mt-1 text-xs font-semibold text-white">{rule.eventName}</p>
                          <p className="mt-0.5 line-clamp-2 text-[11px] text-slate-400">{rule.headline}</p>
                        </div>

                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() => onPreviewGreeting(rule)}
                            aria-label={`Preview ${rule.eventName}`}
                            title="Preview ucapan"
                            className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-medium text-[#7aa2ff] hover:bg-[#5b8cff]/15"
                          >
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            <span className="hidden sm:inline">Preview</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => startEditGreet(rule)}
                            aria-label={`Edit ${rule.eventName}`}
                            className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onChangeData(
                                {
                                  ...data,
                                  greetings: data.greetings.filter((g) => g.id !== rule.id),
                                },
                                'Aturan ucapan dihapus.'
                              )
                            }
                            aria-label={`Hapus ${rule.eventName}`}
                            className="rounded-lg p-2 text-slate-400 hover:bg-rose-500/20 hover:text-rose-200"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

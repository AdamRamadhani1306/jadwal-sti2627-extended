import { useEffect, useMemo, useState } from 'react';
import { Calendar } from 'lucide-react';
import { ADMIN_UNLOCK_SESSION_KEY } from '@/src/config/admin';
import { CLASS_SCHEDULES } from '@/src/data/scheduleData';
import { findActiveGreeting, getTodayDayKey } from '@/src/lib/dateUtils';
import {
  exportDynamicDataJson,
  loadDynamicData,
  resetDynamicData,
  saveDynamicData,
  validateDynamicData,
} from '@/src/lib/storage';
import type { AppDynamicData, ClassCode, DayKey, GreetingRule } from '@/src/types/schedule';
import { Header } from '@/src/components/Header';
import { Hero } from '@/src/components/Hero';
import { GreetingBanner, GreetingModal } from '@/src/components/GreetingBanner';
import { ExamAnnouncements } from '@/src/components/ExamAnnouncements';
import { SessionCard } from '@/src/components/SessionCard';
import { TaskSection } from '@/src/components/TaskSection';
import { InfoSection } from '@/src/components/InfoSection';
import { Footer } from '@/src/components/Footer';
import { AdminModal, type AdminTab } from '@/src/components/AdminModal';
import { Toast, type ToastState } from '@/src/components/Toast';

export default function App() {
  const [activeClass, setActiveClass] = useState<ClassCode>('A');
  const [selectedDay, setSelectedDay] = useState<'all' | DayKey>('all');
  const [dynamicData, setDynamicData] = useState<AppDynamicData>(() => loadDynamicData());

  const [bannerDismissedId, setBannerDismissedId] = useState<string | null>(null);
  const [modalGreeting, setModalGreeting] = useState<GreetingRule | null>(null);
  const [isPreviewGreeting, setIsPreviewGreeting] = useState(false);

  const [adminOpen, setAdminOpen] = useState(false);
  const [adminInitialTab, setAdminInitialTab] = useState<AdminTab>('tasks');
  const [adminUnlocked, setAdminUnlocked] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(ADMIN_UNLOCK_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = (message: string, tone: ToastState['tone'] = 'success') => {
    setToast({ message, tone });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Global shortcut Ctrl+Shift+A / Cmd+Shift+A for Mode Admin
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key.toLowerCase() === 'a') {
        event.preventDefault();
        setAdminInitialTab('tasks');
        setAdminOpen((prev) => !prev);
      }
      if (event.key === 'Escape') {
        if (modalGreeting) {
          setModalGreeting(null);
        } else if (adminOpen) {
          setAdminOpen(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [adminOpen, modalGreeting]);

  const schedule = CLASS_SCHEDULES[activeClass];
  const todayKey = useMemo(() => getTodayDayKey(), []);
  const activeGreeting = useMemo(
    () => findActiveGreeting(dynamicData.greetings),
    [dynamicData.greetings]
  );

  // Never hide other days automatically on initial load: show all by default and only highlight "Hari Ini"
  const visibleDays = useMemo(() => {
    if (selectedDay === 'all') return schedule.days;
    return schedule.days.filter((day) => day.key === selectedDay);
  }, [schedule, selectedDay]);

  const handleSwitchClass = (cls: ClassCode) => {
    setActiveClass(cls);
    setSelectedDay('all');
  };

  const handleUpdateDynamicData = (next: AppDynamicData, toastMessage?: string) => {
    setDynamicData(next);
    saveDynamicData(next);
    if (toastMessage) showToast(toastMessage, 'success');
  };

  const handleToggleTask = (taskId: string) => {
    const nextTasks = dynamicData.tasks.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    handleUpdateDynamicData({ ...dynamicData, tasks: nextTasks });
  };

  const handleUnlockAdmin = () => {
    setAdminUnlocked(true);
    try {
      window.sessionStorage.setItem(ADMIN_UNLOCK_SESSION_KEY, 'true');
    } catch {
      // Ignore sessionStorage restrictions
    }
    showToast('Mode Admin berhasil dibuka.', 'success');
  };

  const handleLockAdmin = () => {
    setAdminUnlocked(false);
    try {
      window.sessionStorage.removeItem(ADMIN_UNLOCK_SESSION_KEY);
    } catch {
      // Ignore sessionStorage restrictions
    }
    showToast('Mode Admin dikunci kembali.', 'info');
  };

  const handleExportJson = () => {
    exportDynamicDataJson(dynamicData);
    showToast('File defaultData.json berhasil diunduh.', 'success');
  };

  const handleImportJson = (rawJson: string) => {
    try {
      const parsed = JSON.parse(rawJson);
      const validated = validateDynamicData(parsed);
      handleUpdateDynamicData(validated, 'Data JSON berhasil di-import dan diterapkan.');
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'File JSON tidak valid.';
      showToast(`Gagal import JSON: ${msg}`, 'error');
    }
  };

  const handleResetDefault = () => {
    const fresh = resetDynamicData();
    setDynamicData(fresh);
    setBannerDismissedId(null);
    showToast('Data dikembalikan ke bawaan default.', 'info');
  };

  const openAdminOnTab = (tab: AdminTab) => {
    setAdminInitialTab(tab);
    setAdminOpen(true);
  };

  const handleOpenPreviewGreeting = () => {
    const fallback = activeGreeting ?? dynamicData.greetings[0] ?? null;
    if (!fallback) {
      showToast('Belum ada aturan ucapan. Tambahkan di Mode Admin.', 'info');
      return;
    }
    setIsPreviewGreeting(!activeGreeting);
    setModalGreeting(fallback);
  };

  const countTasksForSession = (dayKey: DayKey, matkul: string) => {
    return dynamicData.tasks.filter(
      (task) =>
        !task.completed &&
        task.day === dayKey &&
        task.matkul === matkul &&
        (task.targetClass === 'ALL' || task.targetClass === activeClass)
    ).length;
  };

  const scrollToTasks = () => {
    document.getElementById('tugas')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className={`relative min-h-screen bg-[#020617] text-slate-200 transition-colors duration-500 ${
        activeClass === 'B' ? 'class-b-theme' : ''
      }`}
    >
      {/* Ambient grid & glowing orbs */}
      <div className="bg-grid pointer-events-none fixed inset-0 z-0" aria-hidden="true" />
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="ambient-orb orb-a-1" />
        <div className="ambient-orb orb-a-2" />
        <div className="ambient-orb orb-a-3" />
      </div>

      <Header
        onOpenAdmin={() => openAdminOnTab('tasks')}
        isAdminUnlocked={adminUnlocked}
      />

      {/* Automatic date-matched holiday greeting banner */}
      {activeGreeting && bannerDismissedId !== activeGreeting.id && (
        <GreetingBanner
          greeting={activeGreeting}
          onOpenDetail={() => {
            setIsPreviewGreeting(false);
            setModalGreeting(activeGreeting);
          }}
          onDismiss={() => setBannerDismissedId(activeGreeting.id)}
        />
      )}

      <main className="relative z-10">
        <Hero
          schedule={schedule}
          hasActiveGreeting={Boolean(activeGreeting)}
          onPreviewGreeting={handleOpenPreviewGreeting}
        />

        {/* Class Switcher & Day Filters */}
        <section
          id="jadwal"
          className="relative z-10 mx-auto max-w-6xl scroll-mt-20 px-4 pt-2 pb-4 sm:px-6"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <span className="hidden text-xs font-medium tracking-wider text-slate-400 uppercase sm:inline whitespace-nowrap">
                Pilih Kelas
              </span>
              <div
                className="inline-flex rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur-md"
                role="tablist"
                aria-label="Pilih kelas perkuliahan"
              >
                {(['A', 'B'] as const).map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    role="tab"
                    aria-selected={activeClass === cls}
                    onClick={() => handleSwitchClass(cls)}
                    className={`min-h-[38px] rounded-full px-5 text-xs font-semibold whitespace-nowrap transition-all duration-200 active:scale-[0.98] ${
                      activeClass === cls
                        ? 'border border-[#5b8cff]/45 bg-gradient-to-r from-[#5b8cff]/25 to-[#3730a3]/30 text-white shadow-[0_0_16px_rgba(91,140,255,0.18)]'
                        : 'border border-transparent text-slate-400 hover:bg-white/[0.06] hover:text-slate-100'
                    }`}
                  >
                    Kelas {cls}
                  </button>
                ))}
              </div>
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter hari perkuliahan"
            >
              <button
                type="button"
                onClick={() => setSelectedDay('all')}
                className={`min-h-[38px] rounded-full border px-4 text-xs font-medium whitespace-nowrap transition-all duration-150 ${
                  selectedDay === 'all'
                    ? 'border-[#5b8cff]/50 bg-[#5b8cff]/18 text-[#9cbaff]'
                    : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-[#5b8cff]/35 hover:text-slate-100'
                }`}
              >
                Semua Hari
              </button>
              {schedule.days.map((day) => {
                const isToday = day.key === todayKey;
                const isActive = selectedDay === day.key;
                return (
                  <button
                    key={day.key}
                    type="button"
                    onClick={() => setSelectedDay(day.key)}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-4 text-xs font-medium whitespace-nowrap transition-all duration-150 ${
                      isActive
                        ? 'border-[#5b8cff]/50 bg-[#5b8cff]/18 text-[#9cbaff]'
                        : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-[#5b8cff]/35 hover:text-slate-100'
                    }`}
                  >
                    <span>{day.label}</span>
                    {isToday && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#5b8cff]" title="Hari Ini" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Schedule Grid per Day */}
          <div key={`${activeClass}-${selectedDay}`} className="mt-8 space-y-10">
            {visibleDays.map((day) => {
              const isToday = day.key === todayKey;
              return (
                <div
                  key={`${activeClass}-${day.key}`}
                  className={`animate-enter rounded-2xl transition-colors ${
                    isToday
                      ? 'border border-[#5b8cff]/30 bg-[#5b8cff]/[0.035] p-4 sm:p-6'
                      : ''
                  }`}
                >
                  <div className="mb-5 flex flex-col items-start justify-between gap-2 border-b border-white/10 pb-3.5 sm:flex-row sm:items-center">
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className="h-3 w-3 shrink-0 rounded-full shadow-[0_0_12px_rgba(91,140,255,0.5)]"
                        style={{ background: day.dotGradient }}
                        aria-hidden="true"
                      />
                      <h2
                        className="text-xl font-bold text-white sm:text-2xl"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {day.label}
                      </h2>
                      {isToday && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5b8cff]/45 bg-[#5b8cff]/18 px-3 py-0.5 text-[11px] font-semibold text-[#9cbaff]">
                          <Calendar className="h-3 w-3" aria-hidden="true" />
                          <span>Hari Ini</span>
                        </span>
                      )}
                    </div>

                    <span className="text-xs text-slate-400 tabular-nums">{day.summary}</span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {day.sessions.map((session, idx) => (
                      <SessionCard
                        key={session.id}
                        session={session}
                        index={idx}
                        taskCount={countTasksForSession(day.key, session.matkul)}
                        onSelectTasks={scrollToTasks}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <ExamAnnouncements
          announcements={dynamicData.announcements}
          onManage={() => openAdminOnTab('announcements')}
        />

        <TaskSection
          tasks={dynamicData.tasks}
          activeClass={activeClass}
          onToggleComplete={handleToggleTask}
          onOpenAddTask={() => openAdminOnTab('tasks')}
        />

        <InfoSection />
      </main>

      <Footer />

      <GreetingModal
        greeting={modalGreeting}
        allGreetings={dynamicData.greetings}
        isPreviewMode={isPreviewGreeting}
        onSelectPreview={(rule) => setModalGreeting(rule)}
        onClose={() => setModalGreeting(null)}
      />

      <AdminModal
        isOpen={adminOpen}
        isUnlocked={adminUnlocked}
        initialTab={adminInitialTab}
        data={dynamicData}
        onClose={() => setAdminOpen(false)}
        onUnlock={handleUnlockAdmin}
        onLock={handleLockAdmin}
        onChangeData={handleUpdateDynamicData}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
        onResetDefault={handleResetDefault}
        onPreviewGreeting={(rule) => {
          setIsPreviewGreeting(true);
          setModalGreeting(rule);
        }}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

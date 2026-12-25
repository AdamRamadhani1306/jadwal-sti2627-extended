import { useMemo, useState } from 'react';
import { CalendarClock, MapPin, Megaphone, Settings2 } from 'lucide-react';
import type { ExamAnnouncement, ExamType, TargetClass } from '@/src/types/schedule';

interface ExamAnnouncementsProps {
  announcements: ExamAnnouncement[];
  onManage: () => void;
}

export function ExamAnnouncements({ announcements, onManage }: ExamAnnouncementsProps) {
  const [classFilter, setClassFilter] = useState<TargetClass>('ALL');
  const [typeFilter, setTypeFilter] = useState<'ALL' | ExamType>('ALL');

  const activeItems = useMemo(() => {
    return announcements.filter((item) => {
      if (!item.active) return false;
      const matchesClass =
        classFilter === 'ALL' || item.targetClass === 'ALL' || item.targetClass === classFilter;
      const matchesType = typeFilter === 'ALL' || item.type === typeFilter;
      return matchesClass && matchesType;
    });
  }, [announcements, classFilter, typeFilter]);

  return (
    <section id="ujian" className="relative z-10 mx-auto max-w-6xl scroll-mt-20 px-4 py-8 sm:px-6">
      <div className="mb-5 flex flex-col gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            className="flex items-center gap-2.5 text-xl font-bold text-white sm:text-2xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <Megaphone className="h-5 w-5 text-[#5b8cff]" aria-hidden="true" />
            <span>Pemberitahuan ETS &amp; EAS</span>
          </h2>
          <p className="mt-1 text-xs text-slate-400 sm:text-sm">
            Informasi evaluasi tengah dan akhir semester untuk Kelas Reguler A &amp; B.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-white/10 bg-white/[0.04] p-1" role="group" aria-label="Filter jenis ujian">
            {(['ALL', 'ETS', 'EAS'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`min-h-[34px] rounded-md px-3 text-xs font-semibold whitespace-nowrap transition-colors ${
                  typeFilter === t
                    ? 'bg-[#5b8cff]/20 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {t === 'ALL' ? 'Semua' : t}
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-lg border border-white/10 bg-white/[0.04] p-1" role="group" aria-label="Filter kelas pengumuman">
            {(['ALL', 'A', 'B'] as const).map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => setClassFilter(cls)}
                className={`min-h-[34px] rounded-md px-3 text-xs font-semibold whitespace-nowrap transition-colors ${
                  classFilter === cls
                    ? 'bg-[#6d28d9]/30 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {cls === 'ALL' ? 'Semua Kelas' : `Kelas ${cls}`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {activeItems.length === 0 ? (
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-white/15 bg-white/[0.025] p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-slate-200">
              Belum ada pemberitahuan aktif untuk filter ini.
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Tambahkan atau aktifkan jadwal ETS/EAS melalui Mode Admin.
            </p>
          </div>
          <button
            type="button"
            onClick={onManage}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-[#5b8cff]/50 hover:bg-[#5b8cff]/15 whitespace-nowrap"
          >
            <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Kelola di Admin</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {activeItems.map((item, idx) => {
            const isEas = item.type === 'EAS';
            return (
              <article
                key={item.id}
                style={{ animationDelay: `${Math.min(idx * 50, 200)}ms` }}
                className={`animate-enter rounded-2xl border p-5 backdrop-blur-md transition-colors ${
                  isEas
                    ? 'border-violet-400/25 bg-gradient-to-br from-violet-500/[0.08] via-white/[0.03] to-transparent hover:border-violet-400/40'
                    : 'border-[#5b8cff]/25 bg-gradient-to-br from-[#5b8cff]/[0.08] via-white/[0.03] to-transparent hover:border-[#5b8cff]/40'
                }`}
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span
                    className={`font-bold tracking-wider ${
                      isEas ? 'text-violet-300' : 'text-[#7aa2ff]'
                    }`}
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {item.type}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {item.targetClass === 'ALL' ? 'Kelas A & B' : `Kelas ${item.targetClass}`}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-emerald-300 font-medium">Aktif</span>
                </div>

                <h3 className="mt-2.5 text-base font-semibold text-white">{item.title}</h3>

                <div className="mt-3 flex flex-col gap-1.5 text-xs text-slate-300 tabular-nums">
                  {item.dateRange && (
                    <p className="flex items-center gap-2">
                      <CalendarClock className="h-3.5 w-3.5 shrink-0 text-[#5b8cff]" aria-hidden="true" />
                      <span>{item.dateRange}</span>
                    </p>
                  )}
                  {item.location && (
                    <p className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#a78bfa]" aria-hidden="true" />
                      <span>{item.location}</span>
                    </p>
                  )}
                </div>

                {item.notes && (
                  <p className="mt-3 border-t border-white/[0.07] pt-3 text-xs leading-relaxed text-slate-400">
                    {item.notes}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

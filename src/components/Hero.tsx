import { CalendarDays, BookOpen, Users, Gift } from 'lucide-react';
import type { ClassSchedule } from '@/src/types/schedule';

interface HeroProps {
  schedule: ClassSchedule;
  hasActiveGreeting: boolean;
  onPreviewGreeting: () => void;
}

export function Hero({ schedule, hasActiveGreeting, onPreviewGreeting }: HeroProps) {
  const totalSks = schedule.days.reduce(
    (sum, day) => sum + day.sessions.reduce((s, item) => s + item.sks, 0),
    0
  );

  return (
    <section
      id="top"
      className="relative z-10 mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 pt-10 pb-8 sm:px-6 lg:flex-row lg:items-center lg:pt-14 lg:pb-10"
    >
      <div className="flex-1 min-w-0">
        <p className="mb-3 flex items-center gap-3 text-xs font-medium tracking-wider text-[#5b8cff] uppercase">
          <span className="inline-block h-[1.5px] w-6 bg-[#5b8cff]" aria-hidden="true" />
          <span>Prodi Sistem &amp; Teknologi Informasi · Semester 3</span>
        </p>

        <h1
          className="text-balance text-[clamp(2.25rem,5.2vw,4.1rem)] font-black leading-[1.06] tracking-tight text-white"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Jadwal{' '}
          <span className="bg-gradient-to-br from-[#5b8cff] via-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">
            Perkuliahan
          </span>
        </h1>

        <p
          key={schedule.code}
          className="animate-enter mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base"
        >
          {schedule.heroDesc}
        </p>

        <div
          key={`stats-${schedule.code}`}
          className="animate-enter mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm text-slate-200 tabular-nums"
        >
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-[#5b8cff]" aria-hidden="true" />
            <span>{schedule.totalDays} Hari Kuliah</span>
          </span>
          <span className="text-slate-600" aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-[#818cf8]" aria-hidden="true" />
            <span>
              {schedule.totalCourses} Mata Kuliah ({totalSks} SKS)
            </span>
          </span>
          <span className="text-slate-600" aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-2">
            <Users className="h-4 w-4 text-[#a78bfa]" aria-hidden="true" />
            <span>{schedule.totalLecturers} Dosen</span>
          </span>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href="#jadwal"
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-gradient-to-r from-[#5b8cff] via-[#3730a3] to-[#6d28d9] px-5 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(91,140,255,0.28)] transition-all duration-150 hover:brightness-110 active:scale-[0.98] whitespace-nowrap"
          >
            Lihat Jadwal Kelas {schedule.code}
          </a>
          <button
            type="button"
            onClick={onPreviewGreeting}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 transition-all duration-150 hover:border-[#5b8cff]/45 hover:bg-[#5b8cff]/10 hover:text-white active:scale-[0.98] whitespace-nowrap"
          >
            <Gift className="h-3.5 w-3.5 text-[#5b8cff]" aria-hidden="true" />
            <span>{hasActiveGreeting ? 'Lihat Ucapan Hari Ini' : 'Preview Ucapan Event'}</span>
          </button>
        </div>
      </div>

      <div className="hidden shrink-0 lg:block lg:w-[290px]" aria-hidden="true">
        <svg viewBox="0 0 360 250" className="w-full opacity-75">
          <defs>
            <linearGradient id="stiCircuitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={schedule.code === 'A' ? '#5b8cff' : '#a78bfa'} />
              <stop offset="100%" stopColor={schedule.code === 'A' ? '#3730a3' : '#6d28d9'} />
            </linearGradient>
          </defs>
          <g stroke="url(#stiCircuitGrad)" strokeWidth="1.5" fill="none" opacity="0.45">
            <path d="M40 42 H320 V208 H40 Z" />
            <path d="M180 42 V125" />
            <path d="M40 125 H320" />
            <path d="M110 42 V84 H180" />
            <path d="M250 125 V208" />
            <path d="M110 166 V208" />
            <path d="M250 84 H320" />
            <circle cx="40" cy="125" r="7" />
            <circle cx="320" cy="125" r="7" />
            <circle cx="180" cy="42" r="7" />
            <circle cx="180" cy="208" r="7" />
          </g>
          <circle cx="180" cy="125" r="6" fill="url(#stiCircuitGrad)" className="circuit-pulse" />
          <circle cx="110" cy="84" r="4.5" fill="url(#stiCircuitGrad)" className="circuit-pulse-delay" />
          <circle cx="250" cy="125" r="4.5" fill="url(#stiCircuitGrad)" className="circuit-pulse-late" />
          <circle cx="110" cy="166" r="4" fill="url(#stiCircuitGrad)" className="circuit-pulse-delay" />
          <circle cx="250" cy="84" r="4" fill="url(#stiCircuitGrad)" className="circuit-pulse" />
        </svg>
      </div>
    </section>
  );
}

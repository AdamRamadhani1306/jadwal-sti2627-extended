import type { MouseEvent } from 'react';
import { User, Monitor, ListTodo } from 'lucide-react';
import type { SessionItem } from '@/src/types/schedule';

interface SessionCardProps {
  session: SessionItem;
  index: number;
  taskCount: number;
  onSelectTasks?: () => void;
}

export function SessionCard({ session, index, taskCount, onSelectTasks }: SessionCardProps) {
  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rx = ((y - rect.height / 2) / rect.height) * -5;
    const ry = ((x - rect.width / 2) / rect.width) * 5;

    card.style.setProperty('--glow-x', `${x}px`);
    card.style.setProperty('--glow-y', `${y}px`);
    card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -3px, 0)`;
  };

  const handleMouseLeave = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.transform = '';
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        animationDelay: `${Math.min(index * 45, 220)}ms`,
        ['--card-glow' as string]: `${session.accentColor}2b`,
      }}
      className="session-tilt-card animate-enter flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md hover:border-white/20 hover:bg-white/[0.065]"
    >
      <div className="flex items-start gap-4">
        <div className="flex min-w-[74px] shrink-0 flex-col items-start border-r border-white/10 pr-3.5 tabular-nums">
          <span
            className="text-xs font-bold tracking-wider"
            style={{ fontFamily: 'var(--font-display)', color: session.accentColor }}
          >
            {session.sesi}
          </span>
          <span className="mt-1 text-[11px] leading-snug text-slate-400 whitespace-nowrap">
            {session.timeRange}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-[15px] font-semibold leading-snug text-slate-100">
            {session.matkul}{' '}
            <span className="font-normal text-xs text-slate-400 tabular-nums whitespace-nowrap">
              · {session.sks} SKS
            </span>
          </h3>

          <p className="mt-2.5 flex items-center gap-2 text-xs text-slate-300/85">
            <User className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
            <span className="truncate" title={session.dosen}>
              {session.dosen}
            </span>
          </p>

          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
            <span className="inline-flex items-center gap-1.5 text-[#7aa2ff]">
              <Monitor className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{session.room}</span>
            </span>
            {session.room.toLowerCase().includes('lab') && (
              <span className="text-slate-500">· Praktikum</span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.06] pt-3">
        <span
          className="inline-block h-1 w-10 rounded-full"
          style={{
            background: `linear-gradient(90deg, ${session.accentColor}, transparent)`,
          }}
          aria-hidden="true"
        />

        {taskCount > 0 ? (
          <button
            type="button"
            onClick={onSelectTasks}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300 transition-colors hover:text-amber-200 focus:outline-none focus-visible:underline"
          >
            <ListTodo className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums">{taskCount} tugas aktif</span>
          </button>
        ) : (
          <span className="text-[11px] text-slate-500">Sesi terjadwal</span>
        )}
      </div>
    </article>
  );
}

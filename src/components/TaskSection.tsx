import { useMemo, useState } from 'react';
import { CheckSquare, Square, Plus, Calendar, BookOpen } from 'lucide-react';
import type { ClassCode, TaskItem } from '@/src/types/schedule';
import { formatDeadlineDisplay, getDayLabel } from '@/src/lib/dateUtils';

interface TaskSectionProps {
  tasks: TaskItem[];
  activeClass: ClassCode;
  onToggleComplete: (taskId: string) => void;
  onOpenAddTask: () => void;
}

export function TaskSection({
  tasks,
  activeClass,
  onToggleComplete,
  onOpenAddTask,
}: TaskSectionProps) {
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'done'>('all');

  const classTasks = useMemo(() => {
    return tasks.filter(
      (task) => task.targetClass === 'ALL' || task.targetClass === activeClass
    );
  }, [tasks, activeClass]);

  const filteredTasks = useMemo(() => {
    return classTasks.filter((task) => {
      if (statusFilter === 'pending') return !task.completed;
      if (statusFilter === 'done') return task.completed;
      return true;
    });
  }, [classTasks, statusFilter]);

  const pendingCount = classTasks.filter((t) => !t.completed).length;

  return (
    <section id="tugas" className="relative z-10 mx-auto max-w-6xl scroll-mt-20 px-4 py-8 sm:px-6">
      <div className="mb-5 flex flex-col gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            className="text-xl font-bold text-white sm:text-2xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Tugas Perkuliahan
          </h2>
          <p className="mt-1 text-xs text-slate-400 tabular-nums sm:text-sm">
            Daftar tugas untuk Kelas {activeClass} · {pendingCount} belum selesai dari {classTasks.length} tugas.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-white/10 bg-white/[0.04] p-1" role="group" aria-label="Filter status tugas">
            {(
              [
                { id: 'all', label: 'Semua' },
                { id: 'pending', label: 'Aktif' },
                { id: 'done', label: 'Selesai' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStatusFilter(opt.id)}
                className={`min-h-[34px] rounded-md px-3 text-xs font-semibold whitespace-nowrap transition-colors ${
                  statusFilter === opt.id
                    ? 'bg-[#5b8cff]/20 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenAddTask}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-[#5b8cff]/45 hover:bg-[#5b8cff]/15 whitespace-nowrap"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Kelola Tugas</span>
          </button>
        </div>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-white/15 bg-white/[0.025] p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-slate-200">
              {classTasks.length === 0
                ? `Belum ada tugas tercatat untuk Kelas ${activeClass}.`
                : 'Tidak ada tugas pada filter status ini.'}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Admin kelas dapat menambahkan tugas per hari dan deadline lewat Mode Admin, lalu meng-export ke JSON.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAddTask}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#5b8cff]/25 whitespace-nowrap"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tambah di Mode Admin</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className={`flex items-start gap-3.5 rounded-2xl border p-4 transition-colors ${
                task.completed
                  ? 'border-white/[0.06] bg-white/[0.02] text-slate-400'
                  : 'border-white/10 bg-white/[0.04] hover:border-[#5b8cff]/30'
              }`}
            >
              <button
                type="button"
                onClick={() => onToggleComplete(task.id)}
                aria-label={task.completed ? `Tandai "${task.title}" belum selesai` : `Tandai "${task.title}" selesai`}
                className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5b8cff]"
              >
                {task.completed ? (
                  <CheckSquare className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Square className="h-5 w-5 text-slate-500" aria-hidden="true" />
                )}
              </button>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-slate-400">
                  <span>{getDayLabel(task.day)}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {task.targetClass === 'ALL' ? 'Kelas A & B' : `Kelas ${task.targetClass}`}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className={task.completed ? 'text-emerald-400' : 'text-amber-300'}>
                    {task.completed ? 'Selesai' : 'Aktif'}
                  </span>
                </div>

                <h3
                  className={`mt-1 text-sm font-semibold ${
                    task.completed ? 'line-through text-slate-400' : 'text-white'
                  }`}
                >
                  {task.title}
                </h3>

                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5 text-[#5b8cff]" aria-hidden="true" />
                    <span>{task.matkul}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#a78bfa]" aria-hidden="true" />
                    <span>Deadline: {formatDeadlineDisplay(task.deadline)}</span>
                  </span>
                </div>

                {task.notes && (
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{task.notes}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

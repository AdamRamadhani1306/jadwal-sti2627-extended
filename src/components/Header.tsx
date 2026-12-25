import { ShieldCheck } from 'lucide-react';
import { LogoMark } from '@/src/components/LogoMark';

interface HeaderProps {
  onOpenAdmin: () => void;
  isAdminUnlocked: boolean;
}

export function Header({ onOpenAdmin, isAdminUnlocked }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050a14]/82 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#top"
          className="flex min-w-0 shrink-0 items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5b8cff] rounded-lg"
        >
          <LogoMark className="h-10 w-10 rounded-xl" />
          <div className="flex flex-col leading-tight min-w-0">
            <span
              className="text-sm font-extrabold tracking-wide bg-gradient-to-r from-[#5b8cff] to-[#818cf8] bg-clip-text text-transparent whitespace-nowrap"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              STI Semester 3
            </span>
            <span className="hidden text-[11px] text-slate-400 sm:block whitespace-nowrap">
              ITEBIS PGRI Dewantara Jombang
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex" aria-label="Navigasi utama">
          <a
            href="#jadwal"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#5b8cff] focus:outline-none focus-visible:text-[#5b8cff]"
          >
            Jadwal
          </a>
          <a
            href="#ujian"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#5b8cff] focus:outline-none focus-visible:text-[#5b8cff]"
          >
            ETS &amp; EAS
          </a>
          <a
            href="#tugas"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#5b8cff] focus:outline-none focus-visible:text-[#5b8cff]"
          >
            Tugas
          </a>
          <a
            href="#keterangan"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#5b8cff] focus:outline-none focus-visible:text-[#5b8cff]"
          >
            Keterangan
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <span className="hidden text-xs font-medium text-slate-400 tabular-nums lg:inline whitespace-nowrap">
            TA Gasal 2026/2027
          </span>
          <button
            type="button"
            onClick={onOpenAdmin}
            aria-label="Buka Mode Admin (Ctrl+Shift+A)"
            title="Mode Admin (Ctrl+Shift+A)"
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5b8cff] ${
              isAdminUnlocked
                ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
                : 'border-white/15 bg-white/5 text-slate-100 hover:border-[#5b8cff]/50 hover:bg-[#5b8cff]/15 hover:text-white'
            }`}
          >
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{isAdminUnlocked ? 'Admin Aktif' : 'Admin'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

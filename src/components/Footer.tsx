import { LogoMark } from '@/src/components/LogoMark';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#050a14]/75 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-4 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3.5">
          <LogoMark className="h-10 w-10 rounded-lg" alt="Logo STI" />
          <div>
            <p className="text-sm font-semibold text-slate-100">Prodi Sistem Teknologi Informasi</p>
            <p className="text-xs text-slate-400">
              Institut Teknologi dan Bisnis PGRI Dewantara Jombang
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-400 tabular-nums">
          © 2026 STI ITEBIS PGRI Dewantara
        </p>
      </div>
    </footer>
  );
}

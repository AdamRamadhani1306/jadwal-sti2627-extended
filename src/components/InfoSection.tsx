import {
  MapPin,
  Monitor,
  CheckCircle2,
  Clock,
  Bell,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { OFFICIAL_INFO_NOTES } from '@/src/data/scheduleData';
import type { InfoNote } from '@/src/types/schedule';

function renderIcon(iconKey: InfoNote['iconKey']) {
  const cls = 'h-5 w-5 text-[#5b8cff]';
  switch (iconKey) {
    case 'pin':
      return <MapPin className={cls} aria-hidden="true" />;
    case 'lab':
      return <Monitor className={cls} aria-hidden="true" />;
    case 'check':
      return <CheckCircle2 className={cls} aria-hidden="true" />;
    case 'clock':
      return <Clock className={cls} aria-hidden="true" />;
    case 'bell':
      return <Bell className={cls} aria-hidden="true" />;
    case 'phone':
      return <Phone className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
  }
}

export function InfoSection() {
  return (
    <section id="keterangan" className="relative z-10 mx-auto max-w-6xl scroll-mt-20 px-4 pt-8 pb-16 sm:px-6">
      <div className="mb-6 border-b border-white/10 pb-4">
        <h2
          className="text-xl font-bold text-white sm:text-2xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Keterangan Jadwal
        </h2>
        <p className="mt-1 text-xs text-slate-400 sm:text-sm">
          Ketentuan resmi perkuliahan Program Studi Sistem dan Teknologi Informasi.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {OFFICIAL_INFO_NOTES.map((note) => (
          <article
            key={note.id}
            className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md transition-colors hover:border-[#5b8cff]/35"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#5b8cff]/20 bg-[#5b8cff]/10">
                {renderIcon(note.iconKey)}
              </div>
              <h3 className="text-sm font-semibold text-white">{note.title}</h3>
            </div>

            <p className="text-xs leading-relaxed text-slate-400 sm:text-[13px]">
              {note.body}{' '}
              {note.highlight && (
                <strong
                  className={
                    note.iconKey === 'lab'
                      ? 'font-semibold text-[#7aa2ff]'
                      : 'font-semibold text-slate-100'
                  }
                >
                  {note.highlight}
                </strong>
              )}
              {note.id === 'info-3' && ' untuk dapat mengikuti Ujian Akhir Semester (UAS).'}
              {note.id === 'info-4' && ' dari jadwal perkuliahan yang telah ditetapkan.'}
              {note.id === 'info-7' && ' — S1 Sistem dan Teknologi Informasi, ITEBIS PGRI Dewantara Jombang.'}
              {note.whatsapp && (
                <a
                  href="https://wa.me/6281547120896"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#7aa2ff] underline-offset-4 hover:underline"
                >
                  {note.whatsapp}
                </a>
              )}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

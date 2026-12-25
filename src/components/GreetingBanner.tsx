import { X, Gift, Snowflake, Calendar } from 'lucide-react';
import type { GreetingRule, GreetingTheme } from '@/src/types/schedule';
import { formatGreetingRuleDate } from '@/src/lib/dateUtils';

const THEME_STYLES: Record<
  GreetingTheme,
  {
    bannerBorder: string;
    bannerBg: string;
    modalBorder: string;
    modalGlow: string;
    accentText: string;
    buttonBg: string;
  }
> = {
  christmas: {
    bannerBorder: 'border-rose-400/35',
    bannerBg: 'bg-gradient-to-r from-rose-950/70 via-[#0f172a]/85 to-emerald-950/70',
    modalBorder: 'border-rose-400/40',
    modalGlow: 'from-rose-500/20 via-amber-400/10 to-emerald-500/20',
    accentText: 'text-rose-200',
    buttonBg: 'bg-gradient-to-r from-rose-600 to-emerald-600 hover:brightness-110',
  },
  'blue-violet': {
    bannerBorder: 'border-[#5b8cff]/35',
    bannerBg: 'bg-gradient-to-r from-[#172554]/75 via-[#0b1120]/85 to-[#2e1065]/75',
    modalBorder: 'border-[#5b8cff]/40',
    modalGlow: 'from-[#5b8cff]/20 via-[#3730a3]/15 to-[#6d28d9]/20',
    accentText: 'text-[#8db0ff]',
    buttonBg: 'bg-gradient-to-r from-[#5b8cff] to-[#6d28d9] hover:brightness-110',
  },
  emerald: {
    bannerBorder: 'border-emerald-400/35',
    bannerBg: 'bg-gradient-to-r from-emerald-950/75 via-[#0b1120]/85 to-teal-950/75',
    modalBorder: 'border-emerald-400/40',
    modalGlow: 'from-emerald-500/20 via-teal-500/10 to-cyan-500/15',
    accentText: 'text-emerald-200',
    buttonBg: 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:brightness-110',
  },
  amber: {
    bannerBorder: 'border-amber-400/35',
    bannerBg: 'bg-gradient-to-r from-amber-950/75 via-[#0b1120]/85 to-orange-950/70',
    modalBorder: 'border-amber-400/40',
    modalGlow: 'from-amber-500/20 via-orange-500/10 to-yellow-500/15',
    accentText: 'text-amber-200',
    buttonBg: 'bg-gradient-to-r from-amber-600 to-orange-600 hover:brightness-110',
  },
  rose: {
    bannerBorder: 'border-pink-400/35',
    bannerBg: 'bg-gradient-to-r from-pink-950/75 via-[#0b1120]/85 to-purple-950/70',
    modalBorder: 'border-pink-400/40',
    modalGlow: 'from-pink-500/20 via-rose-500/10 to-purple-500/20',
    accentText: 'text-pink-200',
    buttonBg: 'bg-gradient-to-r from-pink-600 to-purple-600 hover:brightness-110',
  },
};

const SNOW_POSITIONS = [
  { left: '8%', duration: '7s', delay: '0s', size: 'h-1.5 w-1.5' },
  { left: '22%', duration: '9s', delay: '1.2s', size: 'h-2 w-2' },
  { left: '38%', duration: '8s', delay: '0.5s', size: 'h-1 w-1' },
  { left: '54%', duration: '10s', delay: '1.8s', size: 'h-1.5 w-1.5' },
  { left: '68%', duration: '7.5s', delay: '0.8s', size: 'h-2 w-2' },
  { left: '82%', duration: '8.5s', delay: '2.1s', size: 'h-1 w-1' },
  { left: '92%', duration: '9.5s', delay: '0.3s', size: 'h-1.5 w-1.5' },
];

interface GreetingBannerProps {
  greeting: GreetingRule;
  onOpenDetail: () => void;
  onDismiss: () => void;
}

export function GreetingBanner({ greeting, onOpenDetail, onDismiss }: GreetingBannerProps) {
  const style = THEME_STYLES[greeting.theme] ?? THEME_STYLES['blue-violet'];

  return (
    <div className="relative z-20 mx-auto max-w-6xl px-4 pt-4 sm:px-6">
      <div
        role="region"
        aria-label={`Ucapan ${greeting.eventName}`}
        className={`animate-enter relative overflow-hidden rounded-2xl border px-4 py-3.5 backdrop-blur-md sm:px-5 ${style.bannerBorder} ${style.bannerBg}`}
      >
        {greeting.theme === 'christmas' && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {SNOW_POSITIONS.map((flake, idx) => (
              <span
                key={idx}
                className={`snow-flake absolute -top-2 rounded-full bg-white/60 ${flake.size}`}
                style={{
                  left: flake.left,
                  animationDuration: flake.duration,
                  animationDelay: flake.delay,
                }}
              />
            ))}
          </div>
        )}

        <div className="relative flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex min-w-0 items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10">
              {greeting.theme === 'christmas' ? (
                <Snowflake className={`h-4 w-4 ${style.accentText}`} aria-hidden="true" />
              ) : (
                <Gift className={`h-4 w-4 ${style.accentText}`} aria-hidden="true" />
              )}
            </div>
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-x-2 text-[11px] font-medium text-slate-300">
                <span className={style.accentText}>{greeting.eventName}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{formatGreetingRuleDate(greeting)}</span>
              </p>
              <p className="mt-0.5 text-sm font-semibold text-white">{greeting.headline}</p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
            <button
              type="button"
              onClick={onOpenDetail}
              className="min-h-[36px] rounded-lg border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
            >
              Baca Ucapan
            </button>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Sembunyikan banner ucapan"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface GreetingModalProps {
  greeting: GreetingRule | null;
  allGreetings: GreetingRule[];
  isPreviewMode: boolean;
  onSelectPreview: (rule: GreetingRule) => void;
  onClose: () => void;
}

export function GreetingModal({
  greeting,
  allGreetings,
  isPreviewMode,
  onSelectPreview,
  onClose,
}: GreetingModalProps) {
  if (!greeting) return null;
  const style = THEME_STYLES[greeting.theme] ?? THEME_STYLES['blue-violet'];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#020617]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="greeting-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`animate-modal relative w-full max-w-lg overflow-hidden rounded-2xl border bg-[#0b1120] p-6 shadow-2xl sm:p-7 ${style.modalBorder}`}
      >
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-75 ${style.modalGlow}`}
          aria-hidden="true"
        />

        {greeting.theme === 'christmas' && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {SNOW_POSITIONS.map((flake, idx) => (
              <span
                key={idx}
                className={`snow-flake absolute -top-2 rounded-full bg-white/55 ${flake.size}`}
                style={{
                  left: flake.left,
                  animationDuration: flake.duration,
                  animationDelay: flake.delay,
                }}
              />
            ))}
          </div>
        )}

        <div className="relative">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
              {greeting.theme === 'christmas' ? (
                <Snowflake className={`h-4 w-4 ${style.accentText}`} aria-hidden="true" />
              ) : (
                <Gift className={`h-4 w-4 ${style.accentText}`} aria-hidden="true" />
              )}
              <span className={style.accentText}>{greeting.eventName}</span>
              {isPreviewMode && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-300">Mode Preview</span>
                </>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup modal ucapan"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <h2
            id="greeting-modal-title"
            className="mt-4 text-balance text-2xl font-bold text-white sm:text-[1.7rem]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {greeting.headline}
          </h2>

          <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-300 tabular-nums">
            <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span>Jadwal tampil: {formatGreetingRuleDate(greeting)}</span>
          </p>

          <p className="mt-4 text-sm leading-relaxed text-slate-200">{greeting.message}</p>

          {greeting.subMessage && (
            <p className="mt-4 border-t border-white/10 pt-3 text-xs text-slate-300">
              {greeting.subMessage}
            </p>
          )}

          {isPreviewMode && allGreetings.length > 1 && (
            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="mb-2 text-[11px] font-medium text-slate-400">
                Pilih event ucapan lain untuk di-preview:
              </p>
              <div className="flex flex-wrap gap-2">
                {allGreetings.map((rule) => (
                  <button
                    key={rule.id}
                    type="button"
                    onClick={() => onSelectPreview(rule)}
                    className={`min-h-[34px] rounded-lg border px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      rule.id === greeting.id
                        ? 'border-white/40 bg-white/15 text-white'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {rule.eventName}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className={`min-h-[40px] rounded-lg px-5 py-2 text-xs font-semibold text-white transition-all active:scale-[0.98] ${style.buttonBg}`}
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

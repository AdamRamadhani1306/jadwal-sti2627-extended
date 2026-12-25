import { useState } from 'react';

interface LogoMarkProps {
  className?: string;
  alt?: string;
}

export function LogoMark({ className = 'h-11 w-11 rounded-xl', alt = 'Logo Sistem Teknologi Informasi' }: LogoMarkProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex shrink-0 items-center justify-center border border-[#5b8cff]/40 bg-gradient-to-br from-[#0b1120] via-[#172554] to-[#2e1065] shadow-[0_0_16px_rgba(91,140,255,0.22)] ${className}`}
      >
        <span
          className="font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#5b8cff] to-[#a78bfa]"
          style={{ fontFamily: 'var(--font-display)', fontSize: '0.72rem' }}
        >
          STI
        </span>
      </div>
    );
  }

  return (
    <img
      src="/logo-sti.jpeg"
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`shrink-0 object-cover border border-[#5b8cff]/30 shadow-[0_0_16px_rgba(91,140,255,0.2)] ${className}`}
    />
  );
}

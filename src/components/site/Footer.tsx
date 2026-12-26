import { Link } from "@tanstack/react-router";

import { ProShieldEmblem } from "@/components/site/StudioDecor";

const primaryLinks = [
  { to: "/", label: "Beranda" },
  { to: "/aktivasi", label: "Aktivasi" },
  { to: "/testimoni", label: "Live Canvas Testimoni" },
  { to: "/panduan", label: "Panduan Lengkap" },
  { to: "/troubleshooting", label: "Troubleshooting" },
];

const secondaryLinks = [
  { to: "/faq", label: "FAQ" },
  { to: "/status", label: "Status Gateway API" },
  { to: "/sistem", label: "Arsitektur Sistem" },
  { to: "/donasi", label: "Donasi Sukarela" },
  { to: "/kontribusi", label: "Kontribusi" },
];

export function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden border-t border-border bg-card">
      {/* Subtle Top SVG Keyframe Accent Track */}
      <svg
        className="pointer-events-none block h-2 w-full"
        viewBox="0 0 1440 8"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="footerRule" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0" />
            <stop offset="35%" stopColor="var(--primary)" stopOpacity="0.65" />
            <stop offset="65%" stopColor="var(--emerald-signal)" stopOpacity="0.65" />
            <stop offset="100%" stopColor="var(--emerald-signal)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1440" height="2" fill="url(#footerRule)" />
      </svg>

      {/* Subtle Corner Vector Geometry */}
      <svg
        className="pointer-events-none absolute right-0 bottom-0 h-56 w-56 opacity-25"
        viewBox="0 0 220 220"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="200" cy="200" r="140" stroke="var(--primary)" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="200" cy="200" r="92" stroke="var(--emerald-signal)" strokeWidth="1" />
        <path d="M30 200 C 80 120, 130 90, 210 50" stroke="var(--primary)" strokeWidth="1.2" />
      </svg>

      <div className="container-page relative z-10 py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr_1fr]">
          <div className="max-w-md">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src="/images/logo.png"
                alt="Logo Alight Motion Premium Creator"
                width={32}
                height={32}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-8 w-8 rounded-xl border border-border object-cover"
              />
              <span className="font-display text-base font-semibold tracking-tight text-foreground">
                Alight Motion Premium Creator
              </span>
            </Link>
            <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground">
              Utilitas komunitas independen dengan 3-tier failover API untuk membantu aktivasi akun
              melalui verifikasi tautan email secara terpandu, aman, dan tanpa kata sandi.
            </p>
            <div className="mt-5 inline-flex items-center gap-3 rounded-xl border border-border bg-surface/70 px-3.5 py-2.5">
              <ProShieldEmblem className="h-8 w-8 shrink-0" />
              <div className="text-xs leading-snug">
                <p className="font-semibold text-foreground">Zero-Credential &amp; PII Masked</p>
                <p className="font-mono text-[11px] text-muted-foreground">
                  Gratis · Unofficial · Anti-Resale
                </p>
              </div>
            </div>
          </div>

          <nav aria-label="Navigasi layanan">
            <p className="font-mono text-xs font-semibold tracking-wider text-foreground uppercase">
              Alur &amp; Panduan
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {primaryLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <span className="h-1 w-1 rounded-full bg-primary/50" aria-hidden="true" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Informasi dan dukungan">
            <p className="font-mono text-xs font-semibold tracking-wider text-foreground uppercase">
              Informasi &amp; Dukungan
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {secondaryLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <span className="h-1 w-1 rounded-full bg-emerald-signal/60" aria-hidden="true" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            Layanan komunitas independen oleh Nimzz. Tidak berafiliasi dengan Alight Creative Inc.
          </p>
          <p className="flex items-center gap-2 font-mono tabular-nums">
            <i className="fa-solid fa-shuffle text-primary" aria-hidden="true" />
            <span>Multi-Node Auto-Failover · Zero Password</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

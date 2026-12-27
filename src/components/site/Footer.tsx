import { Link } from "@tanstack/react-router";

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
    <footer className="mt-16 border-t border-ink bg-paper">
      <div className="container-page py-14 sm:py-16">
        <div className="border-b border-rule pb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-3 no-underline"
            aria-label="Alight Motion Premium Creator — beranda"
          >
            <img
              src="/images/logo.png"
              alt=""
              width={36}
              height={36}
              referrerPolicy="no-referrer"
              className="h-9 w-9 rounded-md border border-rule object-cover"
            />
            <span className="font-display text-2xl font-bold tracking-[-0.035em] text-ink sm:text-3xl">
              Alight Motion Premium Creator
            </span>
          </Link>
        </div>

        <div className="grid gap-10 pt-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div className="max-w-md space-y-4">
            <p className="text-sm leading-relaxed text-ink-2">
              Utilitas komunitas independen dengan failover tiga server untuk membantu aktivasi
              akun melalui verifikasi tautan email secara terpandu, aman, dan tanpa kata sandi.
            </p>
            <p className="text-sm text-ink-muted">
              Gratis untuk komunitas kreator. Unofficial dan dilarang diperjualbelikan.
            </p>
          </div>

          <nav aria-label="Navigasi layanan">
            <p className="text-sm font-semibold text-ink">Alur dan panduan</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {primaryLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="font-normal text-ink-2 no-underline transition-colors duration-[120ms] hover:text-signal hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Informasi dan dukungan">
            <p className="text-sm font-semibold text-ink">Informasi dan dukungan</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {secondaryLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="font-normal text-ink-2 no-underline transition-colors duration-[120ms] hover:text-signal hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-rule pt-6 text-sm text-ink-muted sm:flex-row sm:items-center">
          <p>
            Layanan komunitas independen oleh Nimzz. Tidak berafiliasi dengan Alight Creative Inc.
          </p>
          <p>Failover otomatis multi-node tanpa kata sandi</p>
        </div>
      </div>
    </footer>
  );
}

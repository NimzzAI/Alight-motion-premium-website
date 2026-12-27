import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const navItems = [
  { to: "/", label: "Beranda" },
  { to: "/aktivasi", label: "Aktivasi" },
  { to: "/testimoni", label: "Testimoni" },
  { to: "/panduan", label: "Panduan" },
  { to: "/troubleshooting", label: "Bantuan" },
  { to: "/status", label: "Status" },
  { to: "/donasi", label: "Donasi" },
  { to: "/kontribusi", label: "Kontribusi" },
] as const;

const THEME_STORAGE_KEY = "amp-studio-theme";

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(
      document.documentElement.dataset.mode === "dark" ||
        document.documentElement.classList.contains("dark"),
    );
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.mode = next ? "dark" : "light";
    document.documentElement.classList.toggle("dark", next);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next ? "#111110" : "#fafaf8");
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? "Beralih ke mode terang" : "Beralih ke mode gelap"}
      title={dark ? "Mode terang" : "Mode gelap"}
      className="motion-press icon-hit inline-flex h-10 w-10 items-center justify-center rounded-control border border-rule bg-paper-2 text-ink-2 hover:border-ink-2 hover:text-ink"
    >
      {dark ? (
        <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="3.6" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M10 2.5V4.2M10 15.8V17.5M2.5 10H4.2M15.8 10H17.5M4.7 4.7L5.9 5.9M14.1 14.1L15.3 15.3M15.3 4.7L14.1 5.9M5.9 14.1L4.7 15.3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M15.9 12.6A6.5 6.5 0 0 1 7.4 4.1a6.5 6.5 0 1 0 8.5 8.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-[var(--z-sticky-nav)] border-b border-rule bg-paper">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link
          to="/"
          aria-label="Alight Motion Creator — kembali ke beranda"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap no-underline"
          onClick={() => setOpen(false)}
        >
          <img
            src="/images/logo.png"
            alt=""
            width={30}
            height={30}
            referrerPolicy="no-referrer"
            className="h-[30px] w-[30px] rounded-md border border-rule object-cover"
          />
          <span className="font-display text-base font-bold tracking-[-0.03em] text-ink">
            Alight Motion Creator
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="shrink-0 rounded-control px-3 py-2 text-sm font-semibold whitespace-nowrap text-ink-2 no-underline transition-[background-color,color] duration-[120ms] ease-[var(--ease-out)] hover:bg-paper-2 hover:text-ink data-[status=active]:bg-signal-soft data-[status=active]:text-signal-soft-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <ThemeToggle />

          <Link
            to="/aktivasi"
            className="ink-btn hidden min-h-10 px-4 text-sm sm:inline-flex"
          >
            Mulai Aktivasi
          </Link>

          <button
            type="button"
            className="motion-press icon-hit inline-flex h-10 w-10 items-center justify-center rounded-control border border-rule bg-paper-2 text-ink hover:border-ink-2 xl:hidden"
            aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <i
              className={open ? "fa-solid fa-xmark text-sm" : "fa-solid fa-bars text-sm"}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {open && (
        <>
          <div
            className="fixed inset-0 top-16 z-[var(--z-dropdown)] bg-[var(--color-scrim)] xl:hidden"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="animate-page-enter ink-float relative z-[var(--z-sticky-nav)] border-t border-rule bg-paper xl:hidden">
            <ul className="container-page ink-ruled py-3">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    activeOptions={{ exact: item.to === "/" }}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center justify-between py-3 text-base font-semibold text-ink-2 no-underline transition-colors duration-[120ms] hover:text-ink data-[status=active]:text-signal"
                  >
                    <span>{item.label}</span>
                    <i
                      className="fa-solid fa-chevron-right text-xs text-ink-muted"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="container-page pb-4">
              <Link
                to="/aktivasi"
                onClick={() => setOpen(false)}
                className="ink-btn ink-btn--primary w-full"
              >
                Mulai Aktivasi
              </Link>
            </div>
          </div>
        </>
      )}
    </header>
  );
}

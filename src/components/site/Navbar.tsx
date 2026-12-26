import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { KeyframeDiamondIcon } from "@/components/site/StudioDecor";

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
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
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
      title={dark ? "Mode Terang" : "Mode Gelap"}
      className="motion-press inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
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
    <header className="sticky top-0 z-40 border-b border-border bg-background/88 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        {/* Zone 1: Brand Identity */}
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap"
          onClick={() => setOpen(false)}
        >
          <div className="relative">
            <img
              src="/images/logo.png"
              alt="Logo Alight Motion Premium Creator"
              width={32}
              height={32}
              referrerPolicy="no-referrer"
              className="h-8 w-8 rounded-xl border border-border object-cover shadow-2xs transition-transform duration-200 group-hover:scale-105"
            />
            <span
              className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-emerald-signal"
              aria-hidden="true"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-[15px] font-semibold tracking-tight text-foreground">
              Alight Motion Creator
            </span>
            <span className="mt-0.5 hidden font-mono text-[10px] text-muted-foreground sm:block">
              STUDIO BY NIMZZ
            </span>
          </div>
        </Link>

        {/* Zone 2: Center Pill Navigation */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 rounded-full border border-border bg-card/85 p-1 shadow-2xs lg:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="shrink-0 rounded-full px-3 py-1.5 text-[13px] font-medium whitespace-nowrap text-muted-foreground transition-colors duration-150 hover:bg-surface hover:text-foreground data-[status=active]:bg-primary/10 data-[status=active]:font-semibold data-[status=active]:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Zone 3: Theme Toggle + Primary Action */}
        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />

          <Link
            to="/aktivasi"
            className="motion-press hidden items-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-semibold whitespace-nowrap text-primary-foreground shadow-soft hover:bg-primary/92 sm:inline-flex"
          >
            <KeyframeDiamondIcon className="h-3 w-3 text-primary-foreground" />
            <span>Mulai Aktivasi</span>
          </Link>

          <button
            type="button"
            className="motion-press inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card text-foreground hover:bg-surface lg:hidden"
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
            className="fixed inset-0 top-16 z-30 bg-black/25 backdrop-blur-xs lg:hidden"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="animate-step-enter relative z-40 border-t border-border bg-card lg:hidden">
            <ul className="container-page divide-y divide-border/60 py-2">
              {navItems.map((item, idx) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    activeOptions={{ exact: item.to === "/" }}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:font-semibold data-[status=active]:text-primary"
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs text-muted-foreground/70 tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <i
                      className="fa-solid fa-chevron-right text-[11px] text-muted-foreground/60"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
              <li className="pt-3 pb-2">
                <Link
                  to="/aktivasi"
                  onClick={() => setOpen(false)}
                  className="motion-press flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
                >
                  <KeyframeDiamondIcon className="h-3.5 w-3.5" />
                  <span>Mulai Aktivasi</span>
                </Link>
              </li>
            </ul>
          </div>
        </>
      )}
    </header>
  );
}

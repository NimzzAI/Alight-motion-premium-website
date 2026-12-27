import { Link, useLocation } from "@tanstack/react-router";
import { useState } from "react";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";

const primaryItems = [
  { to: "/", label: "Beranda", icon: "fa-solid fa-compass" },
  { to: "/aktivasi", label: "Aktivasi", icon: "fa-solid fa-key" },
  { to: "/testimoni", label: "Testimoni", icon: "fa-solid fa-layer-group" },
] as const;

const menuItems = [
  { to: "/panduan", label: "Panduan Lengkap", icon: "fa-solid fa-book-open" },
  { to: "/troubleshooting", label: "Troubleshooting", icon: "fa-solid fa-screwdriver-wrench" },
  { to: "/faq", label: "Pertanyaan Umum (FAQ)", icon: "fa-solid fa-circle-question" },
  { to: "/status", label: "Status Gateway API", icon: "fa-solid fa-server" },
  { to: "/sistem", label: "Arsitektur Sistem", icon: "fa-solid fa-diagram-project" },
  { to: "/donasi", label: "Donasi Sukarela", icon: "fa-solid fa-hand-holding-heart" },
  { to: "/kontribusi", label: "Profil dan Kontribusi", icon: "fa-solid fa-user" },
] as const;

export function BottomNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useLocation({ select: (location) => location.pathname });

  const isMenuActive = menuItems.some((item) => item.to === pathname);

  return (
    <>
      <nav
        aria-label="Navigasi seluler"
        className="fixed inset-x-0 bottom-0 z-[var(--z-sticky-nav)] border-t border-rule bg-paper lg:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <ul className="grid grid-cols-4">
          {primaryItems.map((item) => {
            const active = pathname === item.to;
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={`motion-press relative flex min-h-14 flex-col items-center justify-center gap-1 py-2 text-xs font-semibold whitespace-nowrap no-underline transition-colors duration-[120ms] ${
                    active ? "text-signal" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {active && (
                    <span
                      className="absolute top-0 h-[2px] w-10 bg-signal"
                      aria-hidden="true"
                    />
                  )}
                  <i className={`${item.icon} text-sm`} aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              className={`motion-press relative flex min-h-14 w-full flex-col items-center justify-center gap-1 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-[120ms] ${
                isMenuActive ? "text-signal" : "text-ink-muted hover:text-ink"
              }`}
            >
              {isMenuActive && (
                <span className="absolute top-0 h-[2px] w-10 bg-signal" aria-hidden="true" />
              )}
              <i className="fa-solid fa-bars text-sm" aria-hidden="true" />
              <span>Lainnya</span>
            </button>
          </li>
        </ul>
      </nav>

      <div className="h-14 lg:hidden" aria-hidden="true" />

      <Drawer open={menuOpen} onOpenChange={setMenuOpen}>
        <DrawerContent className="bg-paper lg:hidden">
          <DrawerHeader className="border-b border-rule pb-3 text-left">
            <DrawerTitle className="font-display text-lg font-bold text-ink">
              Direktori Halaman
            </DrawerTitle>
          </DrawerHeader>
          <ul className="ink-ruled px-4 py-2 pb-6">
            {menuItems.map((item) => (
              <li key={item.to}>
                <DrawerClose asChild>
                  <Link
                    to={item.to}
                    className={`flex min-h-12 items-center justify-between py-3 text-sm font-semibold no-underline transition-colors duration-[120ms] ${
                      pathname === item.to ? "text-signal" : "text-ink hover:text-signal"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <i
                        className={`${item.icon} w-5 text-center text-ink-muted`}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </span>
                    <i
                      className="fa-solid fa-chevron-right text-xs text-ink-muted"
                      aria-hidden="true"
                    />
                  </Link>
                </DrawerClose>
              </li>
            ))}
          </ul>
        </DrawerContent>
      </Drawer>
    </>
  );
}

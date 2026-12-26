import type { ReactNode } from "react";

export type Step = 1 | 2 | 3 | 4 | 5;

export const LINK_LIFETIME_SECONDS = 5 * 60;
export const ACTIVATION_STORAGE_KEY = "am_activation_state";

export const STEP_META: Record<Step, { title: string; short: string; icon: string }> = {
  1: { title: "Masukkan Email", short: "Email", icon: "fa-solid fa-envelope" },
  2: { title: "Kirim Link", short: "Kirim Link", icon: "fa-solid fa-paper-plane" },
  3: { title: "Cek Email", short: "Cek Email", icon: "fa-solid fa-inbox" },
  4: { title: "Salin Magic Link", short: "Salin Link", icon: "fa-solid fa-link" },
  5: {
    title: "Masukkan Magic Link & Verifikasi",
    short: "Verifikasi",
    icon: "fa-solid fa-shield-halved",
  },
};

export function formatCountdown(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function Notice({
  tone,
  children,
}: {
  tone: "info" | "warning" | "error" | "success";
  children: ReactNode;
}) {
  const toneClass = {
    info: "border-primary/25 bg-primary/[0.05] text-foreground",
    success: "border-success/30 bg-success/[0.07] text-foreground",
    warning: "border-warning/35 bg-warning/10 text-warning-foreground",
    error: "border-destructive/35 bg-destructive/8 text-destructive",
  }[tone];

  const icon = {
    info: "fa-solid fa-circle-info text-primary",
    success: "fa-solid fa-circle-check text-success",
    warning: "fa-solid fa-triangle-exclamation text-warning",
    error: "fa-solid fa-circle-exclamation text-destructive",
  }[tone];

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`flex gap-3 rounded-xl border p-3.5 text-xs leading-relaxed sm:text-sm ${toneClass}`}
    >
      <i className={`${icon} mt-0.5 shrink-0`} aria-hidden="true" />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

export function CountdownBanner({
  secondsLeft,
  linkExpired,
}: {
  secondsLeft: number;
  linkExpired: boolean;
}) {
  const progress = Math.max(0, Math.min(1, secondsLeft / LINK_LIFETIME_SECONDS));
  const urgent = !linkExpired && secondsLeft <= 60;

  return (
    <div
      className={`overflow-hidden rounded-xl border p-4 text-xs sm:text-sm ${
        linkExpired
          ? "border-destructive/40 bg-destructive/8 text-destructive"
          : urgent
            ? "border-warning/40 bg-warning/10 text-warning-foreground"
            : "border-border bg-surface text-foreground"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2.5 font-medium">
          <i
            className={
              linkExpired
                ? "fa-solid fa-circle-exclamation text-destructive"
                : urgent
                  ? "fa-solid fa-hourglass-half text-warning"
                  : "fa-regular fa-clock text-primary"
            }
            aria-hidden="true"
          />
          <span>
            {linkExpired
              ? "Magic link sudah kedaluwarsa. Kirim ulang link untuk mendapatkan yang baru."
              : "Magic link berlaku selama 5 menit sejak dikirim:"}
          </span>
        </span>
        {!linkExpired && (
          <span
            className={`rounded-md border px-2 py-0.5 font-mono text-sm font-semibold tabular-nums ${
              urgent
                ? "border-warning/40 bg-card text-warning-foreground"
                : "border-primary/25 bg-card text-primary"
            }`}
          >
            {formatCountdown(secondsLeft)}
          </span>
        )}
      </div>
      {!linkExpired && (
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-border">
          <div
            className={`h-full w-full origin-left transition-transform duration-500 ease-linear ${
              urgent ? "bg-warning" : "bg-primary"
            }`}
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      )}
    </div>
  );
}

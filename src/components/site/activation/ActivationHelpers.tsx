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
    title: "Masukkan Magic Link dan Verifikasi",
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
    info: "border-rule bg-paper-2 text-ink-2",
    success: "border-signal bg-signal-soft text-signal-soft-ink",
    warning: "border-warning bg-[var(--color-warning-soft)] text-warning-foreground",
    error: "border-destructive bg-[var(--color-error-soft)] text-destructive-foreground",
  }[tone];

  const icon = {
    info: "fa-solid fa-circle-info text-ink",
    success: "fa-solid fa-circle-check text-signal",
    warning: "fa-solid fa-triangle-exclamation text-warning",
    error: "fa-solid fa-circle-exclamation text-destructive",
  }[tone];

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`flex gap-3 rounded-control border p-4 text-sm leading-relaxed ${toneClass}`}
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
      className={`rounded-control border p-4 text-sm ${
        linkExpired
          ? "border-destructive bg-[var(--color-error-soft)] text-destructive-foreground"
          : urgent
            ? "border-warning bg-[var(--color-warning-soft)] text-warning-foreground"
            : "border-rule bg-paper-2 text-ink"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2.5 font-semibold">
          <i
            className={
              linkExpired
                ? "fa-solid fa-circle-exclamation text-destructive"
                : urgent
                  ? "fa-solid fa-hourglass-half text-warning"
                  : "fa-regular fa-clock text-signal"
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
            className={`mono-num rounded-md border px-2.5 py-0.5 text-sm font-medium ${
              urgent
                ? "border-warning bg-paper text-warning-foreground"
                : "border-rule bg-paper text-ink"
            }`}
          >
            {formatCountdown(secondsLeft)}
          </span>
        )}
      </div>
      {!linkExpired && (
        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-rule">
          <div
            className={`h-full w-full origin-left transition-transform duration-500 ease-linear ${
              urgent ? "bg-warning" : "bg-signal"
            }`}
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      )}
    </div>
  );
}

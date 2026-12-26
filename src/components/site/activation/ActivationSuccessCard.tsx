import { Link } from "@tanstack/react-router";
import { toast } from "sonner";

import { Notice } from "@/components/site/activation/ActivationHelpers";
import { Reveal, SpotlightSurface } from "@/components/site/MotionPrimitives";
import { CelebrationSealSvg, CornerBrackets } from "@/components/site/StudioDecor";
import { TestimonialCanvasStudio } from "@/components/site/TestimonialCanvas";
import { Button } from "@/components/ui/button";
import type { ActionResult } from "@/lib/am-api.functions";
import {
  maskEmail,
  maskOrderId,
  maskUid,
  type TestimonialRecord,
} from "@/lib/testimonials.functions";

interface ActivationSuccessCardProps {
  result: ActionResult;
  fallbackBenefits?: string[] | undefined;
  onReset: () => void;
}

function SuccessBannerDecor() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 860 220"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="vipGlowA" cx="85%" cy="15%" r="55%">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="vipGlowB" cx="12%" cy="90%" r="48%">
          <stop offset="0%" stopColor="var(--cyan-signal)" stopOpacity="0.2" />
          <stop offset="100%" stopColor="var(--cyan-signal)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="860" height="220" fill="url(#vipGlowA)" />
      <rect width="860" height="220" fill="url(#vipGlowB)" />

      {/* Decorative motion curves */}
      <path
        d="M-20 185 C 180 175, 310 42, 540 62 C 690 76, 760 155, 890 36"
        stroke="var(--primary)"
        strokeOpacity="0.32"
        strokeWidth="1.6"
      />
      <path
        d="M10 205 C 210 190, 360 72, 600 94 C 720 105, 790 165, 880 88"
        stroke="var(--cyan-signal)"
        strokeOpacity="0.24"
        strokeWidth="1.2"
        strokeDasharray="5 7"
        className="animate-dash-flow"
      />

      {/* Orbital VIP ring */}
      <circle cx="765" cy="54" r="56" stroke="var(--primary)" strokeOpacity="0.2" strokeWidth="1.2" />
      <circle
        cx="765"
        cy="54"
        r="86"
        stroke="var(--cyan-signal)"
        strokeOpacity="0.14"
        strokeWidth="1"
        strokeDasharray="4 6"
      />

      {/* Floating geometric confetti diamonds & stars */}
      <g className="animate-confetti-float" transform="translate(650 38) rotate(45)">
        <rect x="-5" y="-5" width="10" height="10" rx="1.5" fill="var(--primary)" fillOpacity="0.85" />
      </g>
      <g
        className="animate-confetti-float"
        style={{ animationDelay: "500ms" }}
        transform="translate(718 118) rotate(45)"
      >
        <rect x="-4" y="-4" width="8" height="8" rx="1.2" fill="var(--warning)" fillOpacity="0.9" />
      </g>
      <g
        className="animate-confetti-float"
        style={{ animationDelay: "900ms" }}
        transform="translate(576 154) rotate(45)"
      >
        <rect x="-4" y="-4" width="8" height="8" rx="1" fill="var(--cyan-signal)" fillOpacity="0.8" />
      </g>
      <g
        className="animate-confetti-float"
        style={{ animationDelay: "300ms" }}
        transform="translate(808 148)"
      >
        <path
          d="M0 -8L2.2 -2.2L8 0L2.2 2.2L0 8L-2.2 2.2L-8 0L-2.2 -2.2L0 -8Z"
          fill="var(--primary)"
          fillOpacity="0.75"
        />
      </g>
      <g
        className="animate-confetti-float"
        style={{ animationDelay: "700ms" }}
        transform="translate(495 36)"
      >
        <path
          d="M0 -6L1.7 -1.7L6 0L1.7 1.7L0 6L-1.7 1.7L-6 0L-1.7 -1.7L0 -6Z"
          fill="var(--warning)"
          fillOpacity="0.85"
        />
      </g>
    </svg>
  );
}

export function ActivationSuccessCard({
  result,
  fallbackBenefits,
  onReset,
}: ActivationSuccessCardProps) {
  const benefits = result.data?.benefits ?? fallbackBenefits ?? [];

  async function copyText(value: string | undefined, label: string) {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      toast.success(`${label} berhasil disalin.`);
    } catch {
      toast.error("Gagal menyalin ke clipboard.");
    }
  }

  async function copyAccountDetails() {
    const summary = [
      `Email: ${result.data?.email ?? "-"}`,
      `UID: ${result.data?.uid ?? "-"}`,
      `Order ID: ${result.data?.orderId ?? "-"}`,
      `Plan: ${result.data?.plan ?? "Alight Motion Pro / Member"}${result.data?.duration ? ` (${result.data.duration})` : ""}`,
      `Berlaku s/d: ${result.data?.validUntil ?? "-"}`,
    ].join("\n");

    await copyText(summary, "Seluruh detail aktivasi");
  }

  const canvasRecord: TestimonialRecord = {
    id: "AM-VERIFIED",
    maskedEmail: maskEmail(result.data?.email),
    maskedUid: maskUid(result.data?.uid),
    maskedOrderId: maskOrderId(result.data?.orderId),
    plan: result.data?.plan ?? "Alight Motion Pro / Member",
    licenseType: "Yearly VIP License",
    productId: "am.full.sub.annual.19q4",
    duration: result.data?.duration ?? "1 Tahun",
    validUntil: result.data?.validUntil ?? "Aktif 1 Tahun",
    activatedAt: new Date().toISOString(),
    source: "live",
  };

  const detailFields = [
    { label: "Email Akun", value: result.data?.email, mono: false, icon: "fa-regular fa-envelope" },
    { label: "User ID (UID)", value: result.data?.uid, mono: true, icon: "fa-solid fa-fingerprint" },
    { label: "Order ID (GPA)", value: result.data?.orderId, mono: true, icon: "fa-solid fa-receipt" },
    {
      label: "Berlaku Hingga",
      value: result.data?.validUntil ?? "Aktif 1 Tahun",
      mono: true,
      accent: true,
      icon: "fa-regular fa-calendar-check",
    },
  ];

  return (
    <div className="animate-fade-up space-y-6">
      {/* Luxury VIP Celebration Hero Card */}
      <div className="relative overflow-hidden rounded-2xl border border-primary/40 bg-card shadow-lift">
        <SuccessBannerDecor />
        <CornerBrackets className="text-primary/50" />

        {/* Subtle Shimmer Sweep */}
        <div
          className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-primary/10 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="relative shrink-0">
                <CelebrationSealSvg className="h-14 w-14" />
              </div>
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/15 px-3 py-1 font-mono text-[11px] font-semibold text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                  <span>PRO VIP UNLOCKED</span>
                </div>
                <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Aktivasi Premium Berhasil!
                </h2>
                <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-muted-foreground">
                  Status keanggotaan Alight Motion Pro untuk akun kamu telah aktif. Simpan rincian
                  di bawah dan unduh sertifikat Canvas HD sebagai bukti aktivasi.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => void copyAccountDetails()}
                className="motion-press gap-2 rounded-xl bg-card/90"
              >
                <i className="fa-regular fa-copy text-xs text-primary" aria-hidden="true" />
                <span>Salin Semua</span>
              </Button>
              <Button asChild size="sm" className="motion-press gap-2 rounded-xl">
                <Link to="/testimoni">
                  <i className="fa-solid fa-vector-square text-xs" aria-hidden="true" />
                  <span>Buka Live Canvas</span>
                </Link>
              </Button>
            </div>
          </div>

          {/* Highlight Pills */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {[
              { icon: "fa-solid fa-crown", text: result.data?.plan ?? "Alight Motion Pro / Member" },
              { icon: "fa-regular fa-clock", text: result.data?.duration ?? "Durasi 1 Tahun" },
              { icon: "fa-solid fa-wand-magic-sparkles", text: "Bebas Watermark" },
              { icon: "fa-solid fa-shield-halved", text: "Sensor Privasi Aktif" },
            ].map((chip) => (
              <span
                key={chip.text}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface/85 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur-xs"
              >
                <i className={`${chip.icon} text-[11px] text-primary`} aria-hidden="true" />
                <span>{chip.text}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Account License Specs & Interactive Copy Cards */}
      <Reveal>
        <SpotlightSurface className="relative p-6 sm:p-8" interactive={false}>
          <CornerBrackets className="text-primary/20" />

          <div className="relative z-10 flex items-center justify-between border-b border-border pb-4">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-wider text-primary uppercase">
                Rincian Lisensi Akun
              </p>
              <h3 className="mt-1 text-lg font-semibold text-foreground">
                Data Aktivasi Terverifikasi
              </h3>
            </div>
            <span className="rounded-full border border-success/30 bg-success/15 px-3 py-1 font-mono text-[11px] font-semibold text-success">
              STATUS: AKTIF
            </span>
          </div>

          <dl className="relative z-10 mt-5 grid gap-3.5 sm:grid-cols-2">
            {detailFields.map((field) => (
              <div
                key={field.label}
                className="group flex items-start justify-between gap-3 rounded-xl border border-border bg-surface/70 p-4 transition-colors hover:border-primary/35"
              >
                <div className="min-w-0">
                  <dt className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground uppercase">
                    <i className={`${field.icon} text-primary`} aria-hidden="true" />
                    <span>{field.label}</span>
                  </dt>
                  <dd
                    className={`mt-1.5 break-all ${
                      field.accent
                        ? "font-mono text-sm font-semibold text-primary tabular-nums"
                        : field.mono
                          ? "font-mono text-xs font-medium text-foreground tabular-nums"
                          : "text-sm font-semibold text-foreground"
                    }`}
                  >
                    {field.value ?? "—"}
                  </dd>
                </div>

                {field.value && (
                  <button
                    type="button"
                    onClick={() => void copyText(field.value, field.label)}
                    aria-label={`Salin ${field.label}`}
                    title={`Salin ${field.label}`}
                    className="motion-press shrink-0 rounded-lg border border-border bg-card p-2 text-xs text-muted-foreground hover:border-primary/40 hover:text-primary"
                  >
                    <i className="fa-regular fa-copy" aria-hidden="true" />
                  </button>
                )}
              </div>
            ))}
          </dl>

          {benefits.length > 0 && (
            <div className="relative z-10 mt-6 border-t border-border pt-6">
              <p className="font-mono text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Keuntungan Paket Aktif
              </p>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 rounded-xl border border-border/60 bg-surface/45 px-3.5 py-2.5 text-sm text-foreground"
                  >
                    <i className="fa-solid fa-circle-check mt-0.5 text-xs text-primary" aria-hidden="true" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </SpotlightSurface>
      </Reveal>

      {/* Upgraded Premium HTML5 Canvas Certificate Section */}
      <Reveal delay={90}>
        <SpotlightSurface className="relative border-primary/30 p-6 sm:p-8" interactive={false}>
          <CornerBrackets className="text-primary/30" />

          <div className="relative z-10 mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-border pb-4">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-wider text-primary uppercase">
                Sertifikat Bukti Aktivasi HD
              </p>
              <h3 className="mt-1 text-lg font-semibold text-foreground sm:text-xl">
                Kartu Canvas Premium (Data Sensitif Disensor Otomatis)
              </h3>
            </div>
            <span className="font-mono text-[11px] text-muted-foreground">
              2160 × 1240 PNG · 4 Tema
            </span>
          </div>

          <div className="relative z-10">
            <TestimonialCanvasStudio record={canvasRecord} defaultTheme="emerald" />
          </div>

          <div className="relative z-10 mt-6 space-y-4">
            <Notice tone="warning">
              Simpan informasi penting akun kamu dengan aman dan jangan membagikan credential apa
              pun kepada orang lain.
            </Notice>

            <Button variant="outline" onClick={onReset} className="motion-press gap-2 rounded-xl">
              <i className="fa-solid fa-rotate-left text-xs" aria-hidden="true" />
              <span>Aktivasi Akun Lain</span>
            </Button>
          </div>
        </SpotlightSurface>
      </Reveal>
    </div>
  );
}

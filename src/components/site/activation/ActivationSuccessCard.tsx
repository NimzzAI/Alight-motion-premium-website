import { Link } from "@tanstack/react-router";
import { toast } from "sonner";

import { Notice } from "@/components/site/activation/ActivationHelpers";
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
    { label: "Email Akun", value: result.data?.email, mono: false },
    { label: "User ID (UID)", value: result.data?.uid, mono: true },
    { label: "Order ID (GPA)", value: result.data?.orderId, mono: true },
    {
      label: "Berlaku Hingga",
      value: result.data?.validUntil ?? "Aktif 1 Tahun",
      mono: true,
      accent: true,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="ink-well border-t-2 border-t-signal p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-display text-3xl font-bold tracking-[-0.035em] text-ink">
                Aktivasi Premium Berhasil
              </h2>
              <span className="ink-tag ink-tag--in">Pro VIP Aktif</span>
            </div>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-2">
              Status keanggotaan Alight Motion Pro untuk akun kamu telah aktif. Simpan rincian di
              bawah dan unduh sertifikat Canvas HD sebagai bukti aktivasi.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Button type="button" variant="outline" onClick={() => void copyAccountDetails()}>
              <i className="fa-regular fa-copy text-xs" aria-hidden="true" />
              <span>Salin Semua</span>
            </Button>
            <Button asChild>
              <Link to="/testimoni">Buka Live Canvas</Link>
            </Button>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-rule pt-5">
          {[
            result.data?.plan ?? "Alight Motion Pro / Member",
            result.data?.duration ?? "Durasi 1 Tahun",
            "Bebas Watermark",
            "Sensor Privasi Aktif",
          ].map((chip) => (
            <span key={chip} className="ink-tag ink-tag--out">
              {chip}
            </span>
          ))}
        </div>
      </div>

      <div className="ink-paper p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink pb-4">
          <h3 className="font-display text-xl font-bold text-ink">Data Aktivasi Terverifikasi</h3>
          <span className="ink-tag ink-tag--in">Aktif</span>
        </div>

        <dl className="divide-y divide-rule">
          {detailFields.map((field) => (
            <div
              key={field.label}
              className="flex items-center justify-between gap-4 py-4"
            >
              <div className="min-w-0">
                <dt className="text-sm text-ink-muted">{field.label}</dt>
                <dd
                  className={`mt-1 break-all ${
                    field.accent
                      ? "mono-num text-base font-medium text-signal"
                      : field.mono
                        ? "mono-num text-sm text-ink"
                        : "text-base font-semibold text-ink"
                  }`}
                >
                  {field.value ?? "Tidak tersedia"}
                </dd>
              </div>

              {field.value && (
                <button
                  type="button"
                  onClick={() => void copyText(field.value, field.label)}
                  aria-label={`Salin ${field.label}`}
                  title={`Salin ${field.label}`}
                  className="motion-press inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-rule bg-paper-2 text-ink-2 hover:border-ink-2 hover:text-ink"
                >
                  <i className="fa-regular fa-copy text-xs" aria-hidden="true" />
                </button>
              )}
            </div>
          ))}
        </dl>

        {benefits.length > 0 && (
          <div className="mt-6 border-t border-rule pt-6">
            <p className="text-sm font-semibold text-ink">Keuntungan paket aktif</p>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5 text-sm text-ink-2">
                  <i className="fa-solid fa-check mt-1 text-xs text-signal" aria-hidden="true" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="ink-paper p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-ink pb-4">
          <h3 className="font-display text-xl font-bold text-ink">
            Kartu Canvas Bukti Aktivasi
          </h3>
          <span className="mono-num text-xs text-ink-muted">2160 × 1240 PNG</span>
        </div>

        <TestimonialCanvasStudio record={canvasRecord} defaultTheme="alabaster" />

        <div className="mt-6 space-y-4">
          <Notice tone="warning">
            Simpan informasi penting akun kamu dengan aman dan jangan membagikan credential apa pun
            kepada orang lain.
          </Notice>

          <Button type="button" variant="outline" onClick={onReset}>
            <i className="fa-solid fa-rotate-left text-xs" aria-hidden="true" />
            <span>Aktivasi Akun Lain</span>
          </Button>
        </div>
      </div>
    </div>
  );
}

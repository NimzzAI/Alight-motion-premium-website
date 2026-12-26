import { Link } from "@tanstack/react-router";
import { toast } from "sonner";

import { Notice } from "@/components/site/activation/ActivationHelpers";
import { SpotlightSurface } from "@/components/site/MotionPrimitives";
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

export function ActivationSuccessCard({
  result,
  fallbackBenefits,
  onReset,
}: ActivationSuccessCardProps) {
  const benefits = result.data?.benefits ?? fallbackBenefits ?? [];

  async function copyAccountDetails() {
    const summary = [
      `Email: ${result.data?.email ?? "-"}`,
      `UID: ${result.data?.uid ?? "-"}`,
      `Order ID: ${result.data?.orderId ?? "-"}`,
      `Plan: ${result.data?.plan ?? "-"}${result.data?.duration ? ` (${result.data.duration})` : ""}`,
      `Berlaku s/d: ${result.data?.validUntil ?? "-"}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summary);
      toast.success("Detail aktivasi berhasil disalin.");
    } catch {
      toast.error("Gagal menyalin ke clipboard.");
    }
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

  return (
    <div className="animate-fade-up space-y-6">
      <SpotlightSurface className="relative border-success/40 p-6 sm:p-8" interactive={false}>
        <CornerBrackets className="text-success/35" />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
          <div className="flex items-center gap-3.5">
            <CelebrationSealSvg className="h-12 w-12 shrink-0" />
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-wide text-success uppercase">
                Verifikasi Pro Selesai
                {result.providerLabel ? ` · via ${result.providerLabel}` : ""}
              </p>
              <h2 className="mt-0.5 text-xl font-semibold text-foreground">
                Aktivasi Berhasil
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => void copyAccountDetails()}
              className="motion-press gap-2"
            >
              <i className="fa-regular fa-copy text-xs" aria-hidden="true" />
              <span>Salin Detail</span>
            </Button>
            <Button asChild size="sm" className="motion-press gap-2">
              <Link to="/testimoni">
                <i className="fa-solid fa-vector-square text-xs" aria-hidden="true" />
                <span>Lihat di Canvas</span>
              </Link>
            </Button>
          </div>
        </div>

        <dl className="relative z-10 mt-6 grid gap-3.5 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface/65 p-4">
            <dt className="font-mono text-[11px] text-muted-foreground uppercase">Email Akun</dt>
            <dd className="mt-1 font-medium break-all text-foreground">
              {result.data?.email ?? "—"}
            </dd>
          </div>
          <div className="rounded-xl border border-border bg-surface/65 p-4">
            <dt className="font-mono text-[11px] text-muted-foreground uppercase">UID</dt>
            <dd className="mt-1 font-mono text-xs font-medium break-all text-foreground tabular-nums">
              {result.data?.uid ?? "—"}
            </dd>
          </div>
          <div className="rounded-xl border border-border bg-surface/65 p-4">
            <dt className="font-mono text-[11px] text-muted-foreground uppercase">Order ID</dt>
            <dd className="mt-1 font-mono text-xs font-medium break-all text-foreground tabular-nums">
              {result.data?.orderId ?? "—"}
            </dd>
          </div>
          <div className="rounded-xl border border-border bg-surface/65 p-4">
            <dt className="font-mono text-[11px] text-muted-foreground uppercase">Berlaku s/d</dt>
            <dd className="mt-1 font-mono text-sm font-semibold text-success tabular-nums">
              {result.data?.validUntil ?? "—"}
            </dd>
          </div>
          <div className="rounded-xl border border-border bg-surface/65 p-4 sm:col-span-2">
            <dt className="font-mono text-[11px] text-muted-foreground uppercase">Paket Aktif</dt>
            <dd className="mt-1 font-semibold text-foreground">
              {result.data?.plan ?? "Alight Motion Pro / Member"}
              {result.data?.duration ? ` · ${result.data.duration}` : ""}
            </dd>
          </div>
        </dl>

        {benefits.length > 0 && (
          <div className="relative z-10 mt-6 border-t border-border pt-6">
            <p className="font-mono text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Keuntungan Paket Aktif
            </p>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2 text-sm text-foreground">
                  <i className="fa-solid fa-check mt-1 text-xs text-success" aria-hidden="true" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="relative z-10 mt-6 border-t border-border pt-6">
          <p className="mb-3 text-sm font-semibold text-foreground">
            Kartu Bukti Canvas (Data Sensitif Disensor Otomatis)
          </p>
          <TestimonialCanvasStudio record={canvasRecord} />
        </div>

        <div className="relative z-10 mt-6 space-y-4">
          <Notice tone="warning">
            Simpan informasi penting akun kamu dengan aman dan jangan membagikan credential apa pun
            kepada orang lain.
          </Notice>

          <Button variant="outline" onClick={onReset} className="motion-press gap-2">
            <i className="fa-solid fa-rotate-left text-xs" aria-hidden="true" />
            <span>Aktivasi Akun Lain</span>
          </Button>
        </div>
      </SpotlightSurface>
    </div>
  );
}

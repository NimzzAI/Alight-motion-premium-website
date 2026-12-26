import { Link, createFileRoute } from "@tanstack/react-router";

import { ApiStatusCard } from "@/components/site/ApiStatusCard";
import { GatewayTopology } from "@/components/site/GatewayTopology";
import { Reveal, SpotlightSurface } from "@/components/site/MotionPrimitives";
import { PageHeader } from "@/components/site/PageHeader";
import { CornerBrackets, KeyframeDiamondIcon } from "@/components/site/StudioDecor";
import { Button } from "@/components/ui/button";
import { buildPageSeo } from "@/config/site";
import { useApiInfo } from "@/hooks/use-api-status";

const description =
  "Cek status 3-tier failover API Alight Motion Premium Creator secara real-time: Theresa API, Kyzz API, dan Nimzz Gateway lengkap dengan latensi dan spesifikasi paket.";

export const Route = createFileRoute("/status")({
  head: () =>
    buildPageSeo({
      title: "Status Gateway API — Alight Motion Premium Creator",
      description,
      path: "/status",
    }),
  component: StatusPage,
});

function StatusPage() {
  const info = useApiInfo();

  return (
    <section className="container-page pt-8 pb-12 sm:pt-12">
      <PageHeader
        index="MONITORING"
        label="Telemetri 3-Tier Failover Gateway"
        detail="Live Check"
        title="Status Gateway API"
        description="Memeriksa kesehatan seluruh server aktivasi secara real-time: Theresa API sebagai gateway utama, Kyzz API sebagai fallback #1, dan Nimzz Gateway sebagai fallback #2."
        actions={
          <Button asChild className="motion-press gap-2 rounded-xl">
            <Link to="/aktivasi">
              <KeyframeDiamondIcon className="h-3.5 w-3.5" />
              <span>Menuju Konsol Aktivasi</span>
            </Link>
          </Button>
        }
      />

      <Reveal className="mt-8">
        <GatewayTopology />
      </Reveal>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[22rem_1fr]">
        <div className="animate-fade-up stagger-1">
          <ApiStatusCard />
        </div>

        <SpotlightSurface className="animate-fade-up stagger-2 relative p-6 sm:p-8" interactive={false}>
          <CornerBrackets className="text-primary/20" />

          <div className="relative z-10 flex items-center justify-between border-b border-border pb-4">
            <div>
              <p className="font-mono text-xs text-muted-foreground">KONFIGURASI LAYANAN</p>
              <h2 className="mt-1 text-xl font-semibold text-foreground">
                Spesifikasi Paket yang Tersedia
              </h2>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
              <i className="fa-solid fa-cubes text-base" aria-hidden="true" />
            </div>
          </div>

          {info.data?.ok ? (
            <>
              <dl className="relative z-10 mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-border bg-surface/65 p-4">
                  <dt className="font-mono text-[11px] text-muted-foreground">NAMA PAKET</dt>
                  <dd className="mt-1.5 font-semibold text-foreground">
                    {info.data.plan?.name ?? "—"}
                  </dd>
                </div>
                <div className="rounded-xl border border-border bg-surface/65 p-4">
                  <dt className="font-mono text-[11px] text-muted-foreground">TIPE LISENSI</dt>
                  <dd className="mt-1.5 font-semibold text-foreground">
                    {info.data.plan?.type ?? "—"}
                  </dd>
                </div>
                <div className="rounded-xl border border-border bg-surface/65 p-4">
                  <dt className="font-mono text-[11px] text-muted-foreground">DURASI AKTIF</dt>
                  <dd className="mt-1.5 font-mono font-semibold text-success tabular-nums">
                    {info.data.plan?.duration ?? "—"}
                  </dd>
                </div>
              </dl>

              {info.data.benefits && info.data.benefits.length > 0 && (
                <div className="relative z-10 mt-6 border-t border-border pt-6">
                  <p className="font-mono text-xs font-semibold text-muted-foreground">
                    DAFTAR KEUNTUNGAN PAKET
                  </p>
                  <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                    {info.data.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground"
                      >
                        <i
                          className="fa-solid fa-check mt-1 text-xs text-success"
                          aria-hidden="true"
                        />
                        <span className="text-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          ) : (
            <div className="relative z-10 mt-6 flex items-center gap-3 rounded-xl border border-border bg-surface p-5 text-sm text-muted-foreground">
              <i
                className={
                  info.isPending
                    ? "fa-solid fa-spinner fa-spin text-primary"
                    : "fa-solid fa-circle-info text-muted-foreground"
                }
                aria-hidden="true"
              />
              <span>
                {info.isPending
                  ? "Mengambil spesifikasi paket dari gateway API..."
                  : "Rincian paket belum dapat dimuat karena layanan sedang tidak terhubung."}
              </span>
            </div>
          )}
        </SpotlightSurface>
      </div>
    </section>
  );
}

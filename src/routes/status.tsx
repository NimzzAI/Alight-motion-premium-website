import { Link, createFileRoute } from "@tanstack/react-router";

import { ApiStatusCard } from "@/components/site/ApiStatusCard";
import { GatewayTopology } from "@/components/site/GatewayTopology";
import { PageHeader } from "@/components/site/PageHeader";
import { buildPageSeo } from "@/config/site";
import { useApiInfo } from "@/hooks/use-api-status";

const description =
  "Cek status multi-node gateway API Alight Motion Premium Creator secara real-time: status online/siaga, latensi server, dan spesifikasi paket.";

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
    <section className="container-page pt-10 pb-16 sm:pt-14 sm:pb-24">
      <PageHeader
        title="Status Gateway API"
        description="Memeriksa kesehatan seluruh node server aktivasi secara real-time lengkap dengan latensi respons dan spesifikasi paket Pro."
        actions={
          <Link to="/aktivasi" className="ink-btn ink-btn--primary">
            Menuju Konsol Aktivasi
          </Link>
        }
      />

      <div className="mt-10">
        <GatewayTopology />
      </div>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <ApiStatusCard />

        <div className="ink-paper p-6 sm:p-8">
          <div className="border-b border-ink pb-4">
            <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink">
              Spesifikasi Paket yang Tersedia
            </h2>
          </div>

          {info.data?.ok ? (
            <>
              <dl className="mt-6 grid gap-6 border-b border-rule pb-6 sm:grid-cols-3">
                <div>
                  <dt className="text-sm text-ink-muted">Nama paket</dt>
                  <dd className="mt-1.5 text-base font-semibold text-ink">
                    {info.data.plan?.name ?? "Tidak tersedia"}
                  </dd>
                </div>
                <div className="sm:border-l sm:border-rule sm:pl-6">
                  <dt className="text-sm text-ink-muted">Tipe lisensi</dt>
                  <dd className="mt-1.5 text-base font-semibold text-ink">
                    {info.data.plan?.type ?? "Tidak tersedia"}
                  </dd>
                </div>
                <div className="sm:border-l sm:border-rule sm:pl-6">
                  <dt className="text-sm text-ink-muted">Durasi aktif</dt>
                  <dd className="mono-num mt-1.5 text-base font-medium text-signal">
                    {info.data.plan?.duration ?? "Tidak tersedia"}
                  </dd>
                </div>
              </dl>

              {info.data.benefits && info.data.benefits.length > 0 && (
                <div className="mt-6">
                  <p className="text-sm font-semibold text-ink">Daftar keuntungan paket</p>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {info.data.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2.5 text-sm text-ink-2">
                        <i
                          className="fa-solid fa-check mt-1 text-xs text-signal"
                          aria-hidden="true"
                        />
                        <span className="text-ink">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          ) : (
            <div className="mt-6 flex items-center gap-3 rounded-control border border-rule bg-paper-2 p-5 text-sm text-ink-2">
              <i
                className={
                  info.isPending
                    ? "fa-solid fa-spinner fa-spin text-signal"
                    : "fa-solid fa-circle-info text-ink-muted"
                }
                aria-hidden="true"
              />
              <span>
                {info.isPending
                  ? "Mengambil spesifikasi paket dari gateway API…"
                  : "Rincian paket belum dapat dimuat karena layanan sedang tidak terhubung."}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

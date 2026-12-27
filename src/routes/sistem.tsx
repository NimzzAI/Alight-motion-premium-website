import { Link, createFileRoute } from "@tanstack/react-router";

import { Disclaimer } from "@/components/site/Disclaimer";
import { GatewayTopology } from "@/components/site/GatewayTopology";
import { SignalPipeline } from "@/components/site/MotionPrimitives";
import { PageHeader } from "@/components/site/PageHeader";
import { buildPageSeo } from "@/config/site";

const description =
  "Arsitektur dan keamanan sistem Alight Motion Premium Creator: failover otomatis multi-node tanpa menyimpan kredensial atau token pengguna.";

export const Route = createFileRoute("/sistem")({
  head: () =>
    buildPageSeo({
      title: "Tentang Sistem & Arsitektur — Alight Motion Premium Creator",
      description,
      path: "/sistem",
    }),
  component: SistemPage,
});

const principles = [
  {
    num: "01",
    title: "Failover Otomatis Multi-Node",
    desc: "Permintaan aktivasi diproses melalui node prioritas utama, lalu otomatis dialihkan ke server cadangan bila node sebelumnya sedang sibuk atau gangguan.",
  },
  {
    num: "02",
    title: "Isolasi API Key Server-Side",
    desc: "Seluruh kunci API disimpan di environment server (SSR). Browser pengguna tidak pernah menerima token, API key, atau data kredensial internal.",
  },
  {
    num: "03",
    title: "Tanpa Password dan Sensor PII",
    desc: "Website tidak pernah meminta kata sandi akun kamu. Data testimoni yang ditampilkan publik disensor otomatis pada email, UID, dan Order ID.",
  },
  {
    num: "04",
    title: "Transparansi Pihak Ketiga",
    desc: "Kecepatan masuknya email Magic Link bergantung pada layanan pengiriman email pihak ketiga dan filter folder Spam Gmail.",
  },
];

function SistemPage() {
  return (
    <>
      <section className="container-page pt-10 pb-8 sm:pt-14">
        <PageHeader
          title="Tentang Sistem"
          description="Website ini bekerja sebagai antarmuka SSR terisolasi dengan routing failover 3 gateway otomatis. Seluruh permintaan ke API eksternal dan penyaringan data sensitif berjalan di sisi server."
          actions={
            <Link to="/status" className="ink-btn">
              Cek Status Server
            </Link>
          }
        />

        <div className="mt-10">
          <GatewayTopology />
        </div>

        <div className="mt-10">
          <SignalPipeline />
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {principles.map((p) => (
            <div key={p.num} className="border-t border-ink pt-5">
              <span className="mono-num text-xs text-ink-muted">{p.num}</span>
              <h2
                className="editorial-heading mt-2 text-ink"
                style={{ fontSize: "var(--text-title)" }}
              >
                {p.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-2">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Disclaimer />
    </>
  );
}

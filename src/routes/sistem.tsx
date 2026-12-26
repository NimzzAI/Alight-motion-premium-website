import { Link, createFileRoute } from "@tanstack/react-router";

import { Disclaimer } from "@/components/site/Disclaimer";
import { GatewayTopology } from "@/components/site/GatewayTopology";
import { Reveal, SignalPipeline, SpotlightSurface } from "@/components/site/MotionPrimitives";
import { PageHeader } from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { buildPageSeo } from "@/config/site";

const description =
  "Arsitektur dan keamanan sistem Alight Motion Premium Creator: failover otomatis 3 server (Theresa API, Kyzz API, Nimzz Gateway) tanpa menyimpan kredensial atau token pengguna.";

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
    icon: "fa-solid fa-shuffle",
    title: "Failover Otomatis 3 Tier",
    desc: "Permintaan aktivasi diproses melalui Theresa API sebagai gateway utama, lalu otomatis dialihkan ke Kyzz API dan Nimzz Gateway bila server sebelumnya sibuk atau gangguan.",
  },
  {
    num: "02",
    icon: "fa-solid fa-lock",
    title: "Isolasi API Key Server-Side",
    desc: "Seluruh kunci API disimpan di environment server (SSR). Browser pengguna tidak pernah menerima token, API key, atau data kredensial internal.",
  },
  {
    num: "03",
    icon: "fa-solid fa-shield-halved",
    title: "Tanpa Password & Sensor PII",
    desc: "Website tidak pernah meminta kata sandi akun kamu. Data testimoni yang ditampilkan publik disensor otomatis pada email, UID, dan Order ID.",
  },
  {
    num: "04",
    icon: "fa-solid fa-clock-rotate-left",
    title: "Transparansi Pihak Ketiga",
    desc: "Kecepatan masuknya email Magic Link bergantung pada layanan pengiriman email pihak ketiga dan filter folder Spam Gmail.",
  },
];

function SistemPage() {
  return (
    <>
      <section className="container-page pt-8 pb-6 sm:pt-12">
        <PageHeader
          index="SISTEM"
          label="Arsitektur & Keamanan"
          detail="SSR + 3-Tier Failover"
          title="Tentang Sistem"
          description="Website ini bekerja sebagai antarmuka SSR terisolasi dengan routing failover 3 gateway otomatis. Seluruh permintaan ke API eksternal dan penyaringan data sensitif berjalan sepenuhnya di sisi server."
          actions={
            <Button asChild variant="outline" className="motion-press gap-2 rounded-xl">
              <Link to="/status">
                <i className="fa-solid fa-server text-xs text-primary" aria-hidden="true" />
                <span>Cek Status Server</span>
              </Link>
            </Button>
          }
        />

        <Reveal className="mt-8">
          <GatewayTopology />
        </Reveal>

        <Reveal delay={80} className="mt-6">
          <SignalPipeline />
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {principles.map((p, idx) => (
            <Reveal key={p.num} delay={idx * 75}>
              <SpotlightSurface className="h-full p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 font-mono text-xs font-semibold text-primary tabular-nums">
                    {p.num}
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-primary">
                    <i className={`${p.icon} text-xs`} aria-hidden="true" />
                  </div>
                </div>
                <h2 className="mt-4 text-base font-semibold text-foreground">{p.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              </SpotlightSurface>
            </Reveal>
          ))}
        </div>
      </section>

      <Disclaimer />
    </>
  );
}

import { Link, createFileRoute } from "@tanstack/react-router";

import { ActivationFlow } from "@/components/site/ActivationFlow";
import { AfterSuccess } from "@/components/site/AfterSuccess";
import { ApiStatusDot } from "@/components/site/ApiStatusDot";
import { SpotlightSurface } from "@/components/site/MotionPrimitives";
import { PageHeader } from "@/components/site/PageHeader";
import { CornerBrackets } from "@/components/site/StudioDecor";
import { Button } from "@/components/ui/button";
import { buildPageSeo } from "@/config/site";

const description =
  "Aktivasi Alight Motion Premium langkah demi langkah: masukkan email, kirim link, salin magic link, lalu verifikasi instan dengan failover 3 gateway.";

export const Route = createFileRoute("/aktivasi")({
  head: () =>
    buildPageSeo({
      title: "Aktivasi Akun — Alight Motion Premium Creator",
      description,
      path: "/aktivasi",
    }),
  component: AktivasiPage,
});

const sideTips = [
  {
    icon: "fa-solid fa-triangle-exclamation",
    title: "Cek Folder Spam",
    desc: "Lebih dari 80% email verifikasi masuk ke folder Spam di Gmail, bukan kotak masuk utama.",
  },
  {
    icon: "fa-solid fa-hand-pointer",
    title: "Tahan & Salin URL",
    desc: "Jangan klik tautan biru secara langsung. Tahan tulisan 'Sign in to Alight Creative' lalu pilih Salin URL.",
  },
  {
    icon: "fa-regular fa-clock",
    title: "Batas Waktu 5 Menit",
    desc: "Setiap tautan hanya berlaku 5 menit sejak dikirim. Jika kedaluwarsa, cukup kirim ulang tautan baru.",
  },
  {
    icon: "fa-solid fa-shuffle",
    title: "Failover Multi-Node Otomatis",
    desc: "Sistem otomatis memilih server tercepat dan berpindah ke cadangan apabila node utama sedang sibuk.",
  },
];

function AktivasiPage() {
  return (
    <>
      <section className="container-page pt-8 pb-8 sm:pt-12">
        <PageHeader
          index="WORKSPACE"
          label="Konsol Aktivasi Mandiri"
          detail="5 Tahap · Auto-Save"
          title="Aktivasi Akun"
          description="Ikuti kelima tahapan di bawah secara berurutan. Progres tahapan kamu tersimpan otomatis saat kamu berpindah ke aplikasi Gmail untuk menyalin tautan."
          actions={<ApiStatusDot />}
        />

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          <div className="animate-fade-up stagger-1 lg:col-span-8">
            <ActivationFlow />
          </div>

          <aside className="animate-fade-up stagger-2 space-y-4 lg:col-span-4">
            <SpotlightSurface className="relative p-5" interactive={false}>
              <CornerBrackets className="text-primary/20" />
              <h2 className="relative z-10 flex items-center gap-2 font-mono text-xs font-semibold tracking-wide text-foreground uppercase">
                <i className="fa-solid fa-lightbulb text-primary" aria-hidden="true" />
                <span>Catatan Penting</span>
              </h2>
              <ul className="relative z-10 mt-4 divide-y divide-border/70">
                {sideTips.map((tip) => (
                  <li key={tip.title} className="py-3 first:pt-0 last:pb-0">
                    <p className="flex items-center gap-2 text-xs font-semibold text-foreground">
                      <i className={`${tip.icon} text-primary`} aria-hidden="true" />
                      <span>{tip.title}</span>
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{tip.desc}</p>
                  </li>
                ))}
              </ul>
            </SpotlightSurface>

            <div className="grid grid-cols-2 gap-2.5">
              <Button asChild variant="outline" className="motion-press w-full gap-2 rounded-xl text-xs">
                <Link to="/panduan">
                  <i className="fa-solid fa-book-open text-xs text-primary" aria-hidden="true" />
                  <span>Panduan Gambar</span>
                </Link>
              </Button>
              <Button asChild variant="outline" className="motion-press w-full gap-2 rounded-xl text-xs">
                <Link to="/troubleshooting">
                  <i className="fa-solid fa-screwdriver-wrench text-xs text-primary" aria-hidden="true" />
                  <span>Solusi Error</span>
                </Link>
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <AfterSuccess />
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";

import { DonationForm } from "@/components/site/DonationForm";
import { Reveal, SpotlightSurface } from "@/components/site/MotionPrimitives";
import { PageHeader } from "@/components/site/PageHeader";
import { CornerBrackets } from "@/components/site/StudioDecor";
import { Button } from "@/components/ui/button";
import { buildPageSeo } from "@/config/site";

const description =
  "Dukung keberlanjutan server Alight Motion Premium Creator secara sukarela lewat QRIS. Scan atau unduh kode QR, lalu unggah bukti transfer.";

export const Route = createFileRoute("/donasi")({
  head: () =>
    buildPageSeo({
      title: "Donasi & Dukungan Server — Alight Motion Premium Creator",
      description,
      path: "/donasi",
    }),
  component: DonasiPage,
});

function DonasiPage() {
  return (
    <section className="container-page pt-8 pb-16 sm:pt-12">
      <PageHeader
        index="DUKUNGAN KOMUNITAS"
        label="Kontribusi Sukarela Pemeliharaan Server"
        detail="QRIS"
        title="Dukung Keberlanjutan Layanan"
        description="Layanan ini disediakan secara gratis dan dikelola mandiri di waktu luang. Jika kamu merasa terbantu dan ingin memberikan apresiasi sukarela untuk pemeliharaan server & kuota API, kamu dapat memindai kode QRIS di bawah ini."
      />

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
        <Reveal direction="left" className="lg:col-span-5">
          <SpotlightSurface className="relative p-6" interactive={false}>
            <CornerBrackets className="text-primary/20" />

            <div className="relative z-10 flex items-center justify-between border-b border-border pb-4">
              <div>
                <p className="font-mono text-xs text-muted-foreground">METODE PEMBAYARAN</p>
                <h2 className="mt-1 text-lg font-semibold text-foreground">
                  Pindai Kode QRIS Resmi
                </h2>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                <i className="fa-solid fa-qrcode text-base" aria-hidden="true" />
              </div>
            </div>

            <div className="relative z-10 mt-5 overflow-hidden rounded-xl border border-border bg-surface p-3">
              <img
                src="/qris.jpg"
                alt="QRIS Nimzz Store — pindai untuk donasi"
                referrerPolicy="no-referrer"
                className="w-full rounded-lg object-contain"
              />
            </div>

            <a href="/qris.jpg" download="qris-nimzz.jpg" className="relative z-10 mt-4 block">
              <Button variant="outline" className="motion-press w-full gap-2 rounded-xl">
                <i className="fa-solid fa-download text-xs" aria-hidden="true" />
                <span>Unduh Gambar QRIS</span>
              </Button>
            </a>
          </SpotlightSurface>
        </Reveal>

        <Reveal direction="right" delay={90} className="lg:col-span-7">
          <div className="mb-4">
            <p className="font-mono text-xs text-muted-foreground">VERIFIKASI DUKUNGAN</p>
            <h2 className="mt-1 text-xl font-semibold text-foreground">
              Kirim Bukti Transfer Donasi
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Unggah tangkapan layar bukti transfer agar dukungan kamu tercatat dengan baik.
            </p>
          </div>
          <DonationForm />
        </Reveal>
      </div>
    </section>
  );
}

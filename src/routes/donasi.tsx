import { createFileRoute } from "@tanstack/react-router";

import { DonationForm } from "@/components/site/DonationForm";
import { PageHeader } from "@/components/site/PageHeader";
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
    <section className="container-page pt-10 pb-16 sm:pt-14 sm:pb-24">
      <PageHeader
        title="Dukung Keberlanjutan Layanan"
        description="Layanan ini disediakan secara gratis dan dikelola mandiri di waktu luang. Jika kamu merasa terbantu dan ingin memberikan apresiasi sukarela untuk pemeliharaan server dan kuota API, kamu dapat memindai kode QRIS di bawah ini."
      />

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="ink-well p-6">
          <div className="border-b border-ink pb-4">
            <h2 className="font-display text-xl font-bold text-ink">Pindai Kode QRIS Resmi</h2>
          </div>

          <figure className="ink-paper m-0 mt-5 overflow-hidden p-3">
            <img
              src="/qris.jpg"
              alt="QRIS Nimzz Store untuk dukungan sukarela"
              width={900}
              height={1200}
              referrerPolicy="no-referrer"
              className="w-full rounded-md object-contain"
            />
          </figure>

          <a href="/qris.jpg" download="qris-nimzz.jpg" className="ink-btn mt-5 w-full">
            <i className="fa-solid fa-download text-xs" aria-hidden="true" />
            <span>Unduh Gambar QRIS</span>
          </a>
        </div>

        <div>
          <div className="mb-5">
            <h2
              className="editorial-heading text-ink"
              style={{ fontSize: "var(--text-title)" }}
            >
              Kirim Bukti Transfer Donasi
            </h2>
            <p className="mt-1.5 text-sm text-ink-2">
              Unggah tangkapan layar bukti transfer agar dukungan kamu tercatat dengan baik.
            </p>
          </div>
          <DonationForm />
        </div>
      </div>
    </section>
  );
}

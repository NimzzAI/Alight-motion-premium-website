import { Link, createFileRoute } from "@tanstack/react-router";

import { ActivationFlow } from "@/components/site/ActivationFlow";
import { AfterSuccess } from "@/components/site/AfterSuccess";
import { ApiStatusDot } from "@/components/site/ApiStatusDot";
import { PageHeader } from "@/components/site/PageHeader";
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
    title: "Cek Folder Spam",
    desc: "Lebih dari 80% email verifikasi masuk ke folder Spam di Gmail, bukan kotak masuk utama.",
  },
  {
    title: "Tahan dan Salin URL",
    desc: "Jangan klik tautan biru secara langsung. Tahan tulisan ‘Sign in to Alight Creative’ lalu pilih Salin URL.",
  },
  {
    title: "Batas Waktu 5 Menit",
    desc: "Setiap tautan hanya berlaku 5 menit sejak dikirim. Jika kedaluwarsa, cukup kirim ulang tautan baru.",
  },
  {
    title: "Pilih Provider Konsisten",
    desc: "Kamu bisa memilih Server Node 01, 02, atau 03 secara langsung. Kirim dan verifikasi link di provider yang sama agar Magic Link tidak bentrok.",
  },
];

function AktivasiPage() {
  return (
    <>
      <section className="container-page pt-10 pb-14 sm:pt-14 sm:pb-20">
        <PageHeader
          title="Aktivasi Akun"
          description="Ikuti kelima tahapan di bawah secara berurutan. Progres tahapan kamu tersimpan otomatis saat berpindah ke Gmail."
          actions={<ApiStatusDot />}
        />

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
          <div>
            <ActivationFlow />
          </div>

          <aside className="space-y-6">
            <div className="ink-well p-6">
              <h2 className="font-display text-lg font-bold text-ink">Catatan Penting</h2>
              <ul className="ink-ruled mt-4">
                {sideTips.map((tip) => (
                  <li key={tip.title} className="py-3.5">
                    <p className="text-sm font-semibold text-ink">{tip.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-2">{tip.desc}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link to="/panduan" className="ink-btn flex-1">
                Panduan Gambar
              </Link>
              <Link to="/troubleshooting" className="ink-btn flex-1">
                Solusi Error
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <AfterSuccess />
    </>
  );
}

import { Link, createFileRoute } from "@tanstack/react-router";

import { AfterSuccess } from "@/components/site/AfterSuccess";
import { SignalPipeline } from "@/components/site/MotionPrimitives";
import { PageHeader } from "@/components/site/PageHeader";
import { absoluteUrl, buildPageSeo } from "@/config/site";

const description =
  "Panduan lengkap step-by-step untuk pemula: dari memasukkan email, memeriksa folder Spam, menyalin URL Magic Link, hingga verifikasi Alight Motion Pro.";

export const Route = createFileRoute("/panduan")({
  head: () => {
    const seo = buildPageSeo({
      title: "Panduan Lengkap — Alight Motion Premium Creator",
      description,
      path: "/panduan",
      ogType: "article",
    });
    return {
      ...seo,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "Cara Aktivasi Alight Motion Premium via Magic Link",
            description,
            totalTime: "PT3M",
            step: steps.map((step, index) => ({
              "@type": "HowToStep",
              position: index + 1,
              name: step.title,
              text: step.intro,
              url: `${absoluteUrl("/panduan")}#step-${index + 1}`,
            })),
          }),
        },
      ],
    };
  },
  component: PanduanPage,
});

type StepImage = { src: string; caption: string };

type Step = {
  title: string;
  intro: string;
  items?: string[];
  note?: string;
  showPipeline?: boolean;
  images?: StepImage[];
};

const steps: Step[] = [
  {
    title: "Masukkan Email",
    intro: "Masukkan email yang ingin kamu gunakan pada kolom email.",
    note: "Gunakan email yang benar-benar bisa kamu akses karena link akan dikirim ke email tersebut.",
  },
  {
    title: "Kirim Link",
    intro:
      "Tekan tombol Kirim Link. Website akan meneruskan permintaan ke layanan failover 3 server, lalu email dikirim ke alamat kamu. Selama proses berjalan, tombol menampilkan status loading.",
    showPipeline: true,
    note: "Jika berhasil, akan muncul pesan: “Link berhasil dikirim. Sekarang buka inbox atau folder Spam email kamu.”",
  },
  {
    title: "Cek Email",
    intro: "Buka email kamu dan cari email dari layanan ini.",
    items: [
      "Buka aplikasi Gmail atau email provider kamu.",
      "Cari email yang berhubungan dengan layanan.",
      "Jika tidak menemukan email, periksa Inbox, Spam, Promotions, dan Junk.",
      "Tunggu beberapa saat jika email belum muncul.",
    ],
    images: [
      { src: "/images/panduan/01-buka-gmail.jpg", caption: "1. Buka aplikasi Gmail di HP kamu." },
      {
        src: "/images/panduan/02-menu-spam.jpg",
        caption: "2. Pencet ikon tiga garis (menu) di pojok kiri atas.",
      },
      {
        src: "/images/panduan/03-pilih-spam.jpg",
        caption: "3. Pilih folder “Spam” karena email verifikasi sering masuk ke sini.",
      },
    ],
    note: "Sudah menemukan emailnya? Tekan tombol “Email Sudah Ditemukan” pada halaman Aktivasi.",
  },
  {
    title: "Salin Magic Link",
    intro: "Magic link adalah link khusus yang dikirim melalui email untuk proses verifikasi.",
    items: [
      "Buka email dari noreply@alight-creative.firebaseapp.com.",
      "Cari tulisan biru “Sign in to Alight Creative” di dalam email.",
      "JANGAN pencet tulisan itu langsung. Tahan/tap-lama sampai muncul menu popup.",
      "Pilih “Salin URL” dari menu popup yang muncul.",
      "Jangan membagikan link kepada orang lain.",
    ],
    images: [
      {
        src: "/images/panduan/04-buka-email.jpg",
        caption: "4. Buka email, cari tulisan “Sign in to Alight Creative”. Jangan dipencet dulu.",
      },
      {
        src: "/images/panduan/05-salin-url.jpg",
        caption: "5. Tahan tulisan itu sampai muncul menu, lalu pilih “Salin URL”.",
      },
    ],
    note: "Jangan membagikan magic link atau informasi akun kepada orang lain.",
  },
  {
    title: "Masukkan Magic Link",
    intro:
      "Pada halaman Aktivasi tersedia dua kolom: Email dan Magic Link. Paste link yang tadi kamu salin ke kolom Magic Link.",
    note: "Pastikan link disalin utuh, tanpa ada karakter yang terpotong.",
  },
  {
    title: "Verifikasi",
    intro:
      "Tekan Verifikasi dan Aktivasi. Website akan memproses verifikasi melalui failover gateway. Jika berhasil, muncul pesan Verifikasi berhasil dan hasil aktivasi beserta kartu Canvas kamu ditampilkan.",
  },
];

function PanduanPage() {
  return (
    <>
      <section className="container-page pt-10 pb-16 sm:pt-14 sm:pb-24">
        <PageHeader
          title="Panduan Lengkap"
          description="Panduan bergambar ini dirancang khusus untuk pemula. Ikuti urutan langkah dari tahap 1 hingga 6."
          actions={
            <Link to="/aktivasi" className="ink-btn ink-btn--primary">
              Mulai Aktivasi
            </Link>
          }
        />

        <ol className="mt-10 divide-y divide-rule">
          {steps.map((step, index) => (
            <li
              key={step.title}
              id={`step-${index + 1}`}
              className="grid gap-6 py-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:gap-10"
            >
              <div className="flex items-baseline gap-4 lg:flex-col lg:gap-2">
                <span className="font-display text-4xl font-bold tracking-[-0.04em] text-ink sm:text-5xl">
                  {index + 1}
                </span>
                <span className="ink-tag ink-tag--out">Tahap {index + 1} dari 6</span>
              </div>

              <div className="min-w-0 space-y-5">
                <div>
                  <h2
                    className="editorial-heading text-ink"
                    style={{ fontSize: "var(--text-title)" }}
                  >
                    {step.title}
                  </h2>
                  <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-ink-2">
                    {step.intro}
                  </p>
                </div>

                {step.items && (
                  <ol className="ink-ruled max-w-2xl text-sm leading-relaxed text-ink-2">
                    {step.items.map((item, itemIndex) => (
                      <li key={item} className="py-2.5">
                        {itemIndex + 1}. {item}
                      </li>
                    ))}
                  </ol>
                )}

                {step.images && (
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    {step.images.map((img, imgIndex) => (
                      <figure
                        key={img.src}
                        className="ink-paper m-0 overflow-hidden"
                      >
                        <img
                          src={img.src}
                          alt={img.caption}
                          width={720}
                          height={1280}
                          referrerPolicy="no-referrer"
                          className="w-full object-cover"
                          fetchPriority={index === 2 && imgIndex === 0 ? "high" : undefined}
                          loading={index === 2 && imgIndex === 0 ? undefined : "lazy"}
                        />
                        <figcaption className="border-t border-rule bg-paper-2 p-3 text-xs leading-snug text-ink-2">
                          {img.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}

                {step.showPipeline && (
                  <div className="pt-2">
                    <SignalPipeline compact />
                  </div>
                )}

                {step.note && (
                  <div className="max-w-2xl rounded-control border border-warning bg-[var(--color-warning-soft)] p-4 text-sm leading-relaxed text-warning-foreground">
                    {step.note}
                  </div>
                )}

                {index < steps.length - 1 && (
                  <div className="pt-1">
                    <Link to="/aktivasi" className="ink-link text-sm">
                      Lanjut ke Tahap {index + 2} di konsol aktivasi
                    </Link>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 border-t border-ink pt-8">
          <Link to="/aktivasi" className="ink-btn">
            Mulai Aktivasi Sekarang
          </Link>
        </div>
      </section>

      <AfterSuccess />
    </>
  );
}

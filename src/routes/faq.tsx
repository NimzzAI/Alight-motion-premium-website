import { Link, createFileRoute } from "@tanstack/react-router";

import { PageHeader } from "@/components/site/PageHeader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buildPageSeo } from "@/config/site";

const description =
  "Pertanyaan yang sering ditanyakan tentang Alight Motion Premium Creator: gratis, unofficial, magic link, failover 3 server, dan status API.";

const faqs = [
  {
    q: "Apakah layanan ini gratis?",
    a: "Ya, website ini dirancang sepenuhnya sebagai layanan gratis untuk komunitas dan dilarang keras untuk diperjualbelikan.",
  },
  {
    q: "Apakah ini website resmi Alight Motion?",
    a: "Tidak. Ini adalah utilitas komunitas independen (unofficial) yang dibuat dan dikelola oleh Nimzz.",
  },
  {
    q: "Apakah harus paham coding atau teknis?",
    a: "Tidak perlu. Kamu cukup mengikuti alur 5 langkah terpandu mulai dari memasukkan alamat email hingga menempelkan tautan verifikasi.",
  },
  {
    q: "Apa itu Magic Link?",
    a: "Magic Link adalah tautan masuk khusus sekali pakai yang dikirim melalui email oleh sistem untuk memverifikasi dan mengaktifkan status akun kamu.",
  },
  {
    q: "Kenapa email verifikasi tidak muncul di kotak masuk?",
    a: "Sebagian besar pesan verifikasi otomatis diarahkan oleh Gmail ke folder Spam, Promotions, atau Updates. Pastikan kamu memeriksa folder Spam terlebih dahulu.",
  },
  {
    q: "Bagaimana cara kerja sistem Multi-Node Failover?",
    a: "Permintaan kamu diproses oleh node server tercepat. Jika server utama sedang penuh atau gangguan, sistem otomatis beralih ke node cadangan tanpa kamu perlu mengulang dari awal.",
  },
  {
    q: "Apakah Magic Link boleh dibagikan ke orang lain?",
    a: "Tidak boleh. Tautan verifikasi bersifat rahasia untuk akun kamu sendiri dan hanya berlaku selama 5 menit untuk satu kali penggunaan.",
  },
];

export const Route = createFileRoute("/faq")({
  head: () => {
    const seo = buildPageSeo({
      title: "Pertanyaan Umum (FAQ) — Alight Motion Premium Creator",
      description,
      path: "/faq",
    });
    return {
      ...seo,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          }),
        },
      ],
    };
  },
  component: FaqPage,
});

function FaqPage() {
  return (
    <section className="container-page pt-10 pb-16 sm:pt-14 sm:pb-24">
      <PageHeader
        title="Pertanyaan Umum (FAQ)"
        description="Jawaban ringkas untuk pertanyaan yang paling sering diajukan sebelum memulai proses aktivasi."
        actions={
          <Link to="/troubleshooting" className="ink-btn">
            Lihat Solusi Error
          </Link>
        }
      />

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <div className="space-y-4">
          <p className="text-base leading-relaxed text-ink-2">
            Masih menemui kendala teknis saat menyalin tautan atau memverifikasi email? Cek daftar
            kode error atau langsung mulai dari halaman aktivasi.
          </p>
          <div className="flex flex-col items-start gap-2.5 pt-1 text-sm">
            <Link to="/aktivasi" className="ink-link">
              Buka Konsol Aktivasi
            </Link>
            <Link to="/panduan" className="ink-link">
              Baca Panduan Bergambar
            </Link>
          </div>
        </div>

        <div className="border-t border-ink">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.q} value={faq.q} className="border-rule">
                <AccordionTrigger className="py-5 text-left text-base font-semibold text-ink hover:text-signal hover:no-underline">
                  <span className="flex items-baseline gap-4">
                    <span className="mono-num text-xs text-ink-muted">0{index + 1}</span>
                    <span>{faq.q}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pl-0 text-sm leading-relaxed text-ink-2 sm:pl-9">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

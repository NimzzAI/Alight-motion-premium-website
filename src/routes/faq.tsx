import { Link, createFileRoute } from "@tanstack/react-router";

import { Reveal, SpotlightSurface } from "@/components/site/MotionPrimitives";
import { PageHeader } from "@/components/site/PageHeader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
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
    <section className="container-page pt-8 pb-12 sm:pt-12">
      <PageHeader
        index="TANYA JAWAB"
        label="Pertanyaan yang Sering Diajukan"
        detail="7 Topik Utama"
        title="Pertanyaan Umum (FAQ)"
        description="Jawaban ringkas untuk pertanyaan yang paling sering diajukan oleh pengguna baru sebelum memulai proses aktivasi."
        actions={
          <Button asChild variant="outline" className="motion-press gap-2 rounded-xl">
            <Link to="/troubleshooting">
              <i className="fa-solid fa-screwdriver-wrench text-xs text-primary" aria-hidden="true" />
              <span>Lihat Solusi Error</span>
            </Link>
          </Button>
        }
      />

      <Reveal delay={80} className="mt-8">
        <SpotlightSurface className="px-6 py-2" interactive={false}>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.q} value={faq.q}>
                <AccordionTrigger className="py-4 text-left text-sm font-semibold hover:no-underline sm:text-base">
                  <span className="flex items-center gap-3.5">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-primary/25 bg-primary/10 font-mono text-[11px] font-semibold text-primary tabular-nums">
                      0{index + 1}
                    </span>
                    <span>{faq.q}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-5 pl-9 text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </SpotlightSurface>
      </Reveal>
    </section>
  );
}

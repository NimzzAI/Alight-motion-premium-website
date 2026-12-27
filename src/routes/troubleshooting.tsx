import { Link, createFileRoute } from "@tanstack/react-router";

import { ApiStatusCard } from "@/components/site/ApiStatusCard";
import { PageHeader } from "@/components/site/PageHeader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buildPageSeo } from "@/config/site";

const description =
  "Solusi kendala aktivasi Alight Motion Premium: email tidak masuk, INVALID_EMAIL, INVALID_OOB_CODE, EXPIRED_OOB_CODE, TOO_MANY_ATTEMPTS, dan API offline.";

export const Route = createFileRoute("/troubleshooting")({
  head: () =>
    buildPageSeo({
      title: "Troubleshooting & Solusi Error — Alight Motion Premium Creator",
      description,
      path: "/troubleshooting",
    }),
  component: TroubleshootingPage,
});

const problems: {
  title: string;
  isCode?: boolean;
  meaning?: string;
  steps?: string[];
  solution?: string;
}[] = [
  {
    title: "Email tidak masuk",
    steps: [
      "Periksa koneksi internet.",
      "Pastikan email yang kamu masukkan benar.",
      "Periksa folder Spam.",
      "Periksa folder Promotions/Junk.",
      "Tunggu beberapa saat.",
      "Coba kirim ulang jika tombol kirim ulang tersedia.",
    ],
  },
  {
    title: "INVALID_EMAIL",
    isCode: true,
    meaning: "Artinya format email tidak valid.",
    solution: "Pastikan email memiliki format yang benar. Contoh: nama@gmail.com",
  },
  {
    title: "INVALID_OOB_CODE",
    isCode: true,
    meaning: "Artinya link tidak valid atau sudah tidak dapat digunakan.",
    solution: "Minta link baru melalui proses pengiriman email.",
  },
  {
    title: "EXPIRED_OOB_CODE",
    isCode: true,
    meaning: "Artinya link sudah kedaluwarsa.",
    solution: "Kirim link baru dan gunakan link tersebut sebelum masa berlakunya habis.",
  },
  {
    title: "TOO_MANY_ATTEMPTS",
    isCode: true,
    meaning: "Artinya terlalu banyak percobaan dalam waktu tertentu.",
    solution: "Tunggu beberapa saat sebelum mencoba lagi. Jangan melakukan spam request.",
  },
  {
    title: "API Offline",
    meaning: "Artinya seluruh node server aktivasi sedang tidak dapat dihubungi.",
    steps: [
      "Periksa koneksi internet.",
      "Tekan tombol Refresh Status.",
      "Tunggu sampai minimal 1 gateway kembali online.",
    ],
  },
  {
    title: "Aktivasi gagal",
    meaning:
      "Verifikasi link dan proses aktivasi dapat merupakan dua tahap yang berbeda, jadi link bisa valid walaupun aktivasi belum selesai.",
    solution:
      "Link berhasil diproses, tetapi layanan aktivasi belum berhasil menyelesaikan proses. Coba kembali nanti atau hubungi pengelola layanan.",
  },
];

function TroubleshootingPage() {
  return (
    <section className="container-page pt-10 pb-16 sm:pt-14 sm:pb-24">
      <PageHeader
        title="Mengalami Masalah?"
        description="Temukan kode error atau kendala yang kamu alami pada daftar di bawah, lalu ikuti langkah penyelesaiannya."
        actions={
          <Link to="/faq" className="ink-btn">
            Buka FAQ
          </Link>
        }
      />

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
        <div className="border-t border-ink">
          <Accordion type="single" collapsible className="w-full">
            {problems.map((problem, index) => (
              <AccordionItem key={problem.title} value={problem.title} className="border-rule">
                <AccordionTrigger className="py-5 text-left text-base font-semibold text-ink hover:text-signal hover:no-underline">
                  <span className="flex items-baseline gap-4">
                    <span className="mono-num text-xs text-ink-muted">0{index + 1}</span>
                    <span className={problem.isCode ? "font-mono text-sm" : ""}>
                      {problem.title}
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="space-y-3 pb-6 pl-0 text-sm leading-relaxed text-ink-2 sm:pl-9">
                  {problem.meaning && <p>{problem.meaning}</p>}
                  {problem.steps && (
                    <ol className="ink-ruled text-sm text-ink-2">
                      {problem.steps.map((step, idx) => (
                        <li key={step} className="py-2">
                          {idx + 1}. {step}
                        </li>
                      ))}
                    </ol>
                  )}
                  {problem.solution && (
                    <p className="rounded-control border border-rule bg-paper-2 p-4 text-ink">
                      {problem.solution}
                    </p>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <aside className="space-y-5">
          <ApiStatusCard />

          <div className="flex gap-3">
            <Link to="/faq" className="ink-btn flex-1">
              Baca FAQ
            </Link>
            <Link to="/aktivasi" className="ink-btn ink-btn--primary flex-1">
              Coba Lagi
            </Link>
          </div>

          <p className="text-sm leading-relaxed text-ink-muted">
            Website ini tidak pernah menampilkan token, secret, atau credential internal apa pun.
          </p>
        </aside>
      </div>
    </section>
  );
}

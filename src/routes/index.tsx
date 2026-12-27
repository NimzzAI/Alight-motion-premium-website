import { Link, createFileRoute } from "@tanstack/react-router";

import { AfterSuccess } from "@/components/site/AfterSuccess";
import { ApiStatusDot } from "@/components/site/ApiStatusDot";
import { Disclaimer } from "@/components/site/Disclaimer";
import { GatewayTopology } from "@/components/site/GatewayTopology";
import { SignalPipeline } from "@/components/site/MotionPrimitives";
import { WelcomeModal } from "@/components/site/WelcomeModal";
import { siteConfig, buildPageSeo } from "@/config/site";

export const Route = createFileRoute("/")({
  head: () =>
    buildPageSeo({
      title: siteConfig.title,
      description: siteConfig.description,
      path: "/",
    }),
  component: Home,
});

const heroHighlights = [
  { label: "Tanpa Password", detail: "Hanya butuh email aktif" },
  { label: "Multi-Node", detail: "Auto-failover 3 server" },
  { label: "Privasi Terjaga", detail: "Sensor PII dan zero storage" },
];

const quickJourney = [
  {
    step: "1",
    title: "Masukkan Email Aktif",
    desc: "Ketik alamat Gmail yang bisa kamu buka sekarang. Sistem mengirim tautan lewat server tercepat.",
    badge: "±10 detik",
    isActive: false,
  },
  {
    step: "2",
    title: "Salin URL di Folder Spam",
    desc: "Buka Gmail, cek folder Spam, lalu tahan tulisan biru ‘Sign in to Alight Creative’ dan pilih Salin URL.",
    badge: "Jangan diklik",
    isActive: false,
  },
  {
    step: "3",
    title: "Tempel dan Aktifkan Pro",
    desc: "Tempel Magic Link pada konsol verifikasi. Lisensi Pro langsung aktif beserta kartu bukti HTML5 Canvas.",
    badge: "Instan 1 Tahun",
    isActive: true,
  },
];

const checklist = [
  {
    title: "Email Aktif",
    text: "Email aktif yang bisa menerima pesan masuk di HP atau laptop kamu.",
  },
  {
    title: "Akses Inbox dan Spam",
    text: "Akses langsung ke aplikasi email tersebut termasuk folder Spam.",
  },
  {
    title: "Browser Modern",
    text: "Browser modern seperti Google Chrome, Safari, atau Firefox.",
  },
  {
    title: "Koneksi Stabil",
    text: "Jaringan internet yang stabil selama proses verifikasi berlangsung.",
  },
];

const quickAnswers = [
  {
    q: "Website ini apa?",
    a: "Utilitas web untuk mengaktifkan Alight Motion Premium lewat verifikasi Magic Link yang dikirim ke email kamu.",
  },
  {
    q: "Apakah benar-benar gratis?",
    a: "Ya, 100% gratis untuk komunitas kreator dan dilarang keras untuk diperjualbelikan.",
  },
  {
    q: "Bagaimana jika server utama sibuk?",
    a: "Sistem otomatis beralih antar beberapa node server cadangan secara transparan agar aktivasi tetap lancar.",
  },
  {
    q: "Berapa lama proses aktivasinya?",
    a: "Umumnya di bawah 2 menit: kirim email, salin link di folder Spam, lalu tempel untuk verifikasi instan.",
  },
];

function Home() {
  return (
    <>
      <WelcomeModal />

      {/* Banner Hero */}
      <section className="container-page pt-10 pb-10 sm:pt-14 sm:pb-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <div>
            <h1 className="editorial-heading text-ink">Alight Motion Premium Creator</h1>
          </div>

          <div className="space-y-5 lg:pb-1">
            <p className="lead">
              Aktivasi Pro mandiri lewat Magic Link, tanpa password akun.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link to="/aktivasi" className="ink-btn ink-btn--primary min-h-12 px-6">
                Mulai Aktivasi
              </Link>
              <Link to="/testimoni" className="ink-btn min-h-12 px-5">
                Live Testimoni
              </Link>
              <Link to="/panduan" className="ink-link px-2 text-sm">
                Panduan
              </Link>
            </div>

            <div className="pt-1">
              <ApiStatusDot />
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid: Pro Visual Plate + Live 3-Tier Gateway Ledger + 3 Workflow Tiles */}
      <section aria-labelledby="journey-title" className="container-page pb-16 sm:pb-24">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <figure className="ink-photo relative m-0 aspect-[16/10] w-full bg-paper-2">
            <img
              src={siteConfig.thumbnail}
              alt="Tampilan aplikasi Alight Motion dengan status keanggotaan premium aktif"
              width={1280}
              height={800}
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </figure>

          <GatewayTopology compact />
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 id="journey-title" className="editorial-heading text-ink">
            Dirancang Cepat untuk Pemula
          </h2>
          <Link to="/status" className="ink-link text-sm whitespace-nowrap">
            Pantau 3 Gateway
          </Link>
        </div>

        <ol className="mt-8 grid gap-6 md:grid-cols-[minmax(0,4fr)_minmax(0,4fr)_minmax(0,4fr)]">
          {quickJourney.map((item) => (
            <li key={item.step} className="ink-well flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-3xl font-bold tracking-[-0.04em] text-ink">
                    {item.step}
                  </span>
                  <span
                    className={
                      item.isActive ? "ink-tag ink-tag--in" : "ink-tag ink-tag--out"
                    }
                  >
                    {item.badge}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-ink">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-2">{item.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        <dl className="mt-10 grid gap-6 border-t border-rule pt-8 sm:grid-cols-3">
          {heroHighlights.map((item, idx) => (
            <div
              key={item.label}
              className={idx > 0 ? "sm:border-l sm:border-rule sm:pl-6" : ""}
            >
              <dt className="text-base font-semibold text-ink">{item.label}</dt>
              <dd className="mt-1 text-sm text-ink-2">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Persiapan Awal: Split + Ruled List */}
      <section aria-labelledby="before-title" className="container-page section-pad border-t border-rule">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="space-y-6">
            <h2 id="before-title" className="editorial-heading text-ink">
              Sebelum Mulai
            </h2>
            <p className="lead">
              Siapkan empat hal sederhana ini agar proses verifikasi Magic Link berjalan lancar.
            </p>

            <SignalPipeline compact />

            <div className="pt-2">
              <Link to="/aktivasi" className="ink-btn">
                Buka Konsol Aktivasi
              </Link>
            </div>
          </div>

          <ul className="ink-ruled">
            {checklist.map((item) => (
              <li
                key={item.title}
                className="grid gap-2 py-5 sm:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] sm:items-baseline sm:gap-6"
              >
                <h3 className="font-display text-lg font-bold text-ink">{item.title}</h3>
                <p className="text-sm leading-relaxed text-ink-2">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Penjelasan Singkat: Questions as Rows */}
      <section aria-labelledby="quick-title" className="container-page section-pad">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <div className="space-y-5">
            <h2 id="quick-title" className="editorial-heading text-ink">
              Penjelasan Singkat
            </h2>
            <div className="flex flex-col items-start gap-2.5 pt-2 text-sm">
              <Link to="/troubleshooting" className="ink-link">
                Email tidak masuk?
              </Link>
              <Link to="/status" className="ink-link">
                Cek API Status
              </Link>
              <Link to="/sistem" className="ink-link">
                Tentang Sistem
              </Link>
            </div>
          </div>

          <dl className="ink-ruled">
            {quickAnswers.map((item) => (
              <div
                key={item.q}
                className="grid gap-2 py-6 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:items-baseline sm:gap-6"
              >
                <dt className="font-display text-lg font-bold text-ink">{item.q}</dt>
                <dd className="text-sm leading-relaxed text-ink-2">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <AfterSuccess />
      <Disclaimer />
    </>
  );
}

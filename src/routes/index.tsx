import { Link, createFileRoute } from "@tanstack/react-router";

import { AfterSuccess } from "@/components/site/AfterSuccess";
import { ApiStatusDot } from "@/components/site/ApiStatusDot";
import { Disclaimer } from "@/components/site/Disclaimer";
import { GatewayTopology } from "@/components/site/GatewayTopology";
import {
  Reveal,
  SectionIndex,
  SignalPipeline,
  SpotlightSurface,
} from "@/components/site/MotionPrimitives";
import {
  BezierAccentUnderline,
  CornerBrackets,
  HeroAmbientBackdrop,
  KeyframeDiamondIcon,
  KeyframeDivider,
  MotionStageFrame,
} from "@/components/site/StudioDecor";
import { WelcomeModal } from "@/components/site/WelcomeModal";
import { Button } from "@/components/ui/button";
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
  { label: "3-Tier Failover", detail: "Theresa → Kyzz → Nimzz" },
  { label: "Privasi Terjaga", detail: "Sensor PII & zero storage" },
];

const quickJourney = [
  {
    step: "01",
    title: "Masukkan Email Aktif",
    desc: "Ketik alamat Gmail yang bisa kamu buka sekarang. Sistem otomatis mengirim tautan lewat server tercepat.",
    badge: "±10 detik",
    svg: (
      <svg className="h-9 w-9 text-primary" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect x="4" y="8" width="28" height="20" rx="5" fill="var(--primary)" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.6" />
        <path d="M7 12L18 20L29 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="29" cy="9" r="3" fill="var(--emerald-signal)" />
      </svg>
    ),
  },
  {
    step: "02",
    title: "Salin URL di Folder Spam",
    desc: "Buka Gmail, cek folder Spam, lalu tahan tulisan biru 'Sign in to Alight Creative' dan pilih Salin URL.",
    badge: "Jangan diklik",
    svg: (
      <svg className="h-9 w-9 text-primary" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect x="5" y="6" width="18" height="24" rx="4" fill="var(--surface)" stroke="currentColor" strokeWidth="1.6" />
        <rect x="13" y="10" width="18" height="20" rx="4" fill="var(--card)" stroke="var(--emerald-signal)" strokeWidth="1.6" />
        <path d="M18 18H26M18 22H24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    step: "03",
    title: "Tempel & Aktifkan Pro",
    desc: "Tempel Magic Link pada konsol verifikasi. Lisensi Pro langsung aktif beserta kartu bukti HTML5 Canvas.",
    badge: "Instan 1 Tahun",
    svg: (
      <svg className="h-9 w-9 text-primary" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M18 5L29 9.8V18.5C29 25 24.3 30.2 18 32.2C11.7 30.2 7 25 7 18.5V9.8L18 5Z"
          fill="var(--emerald-signal)"
          fillOpacity="0.14"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M13.5 18.6L16.6 21.7L23 15.2"
          stroke="var(--emerald-signal)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const checklist = [
  {
    num: "01",
    icon: "fa-solid fa-envelope",
    title: "Email Aktif",
    text: "Email aktif yang bisa menerima pesan masuk di HP atau laptop kamu.",
  },
  {
    num: "02",
    icon: "fa-solid fa-inbox",
    title: "Akses Inbox & Spam",
    text: "Akses langsung ke aplikasi email tersebut (termasuk folder Spam).",
  },
  {
    num: "03",
    icon: "fa-brands fa-chrome",
    title: "Browser Modern",
    text: "Browser modern seperti Google Chrome, Safari, atau Firefox.",
  },
  {
    num: "04",
    icon: "fa-solid fa-wifi",
    title: "Koneksi Stabil",
    text: "Jaringan internet yang stabil selama proses verifikasi berlangsung.",
  },
];

const quickAnswers = [
  {
    num: "01",
    q: "Website ini apa?",
    a: "Utilitas web untuk mengaktifkan Alight Motion Premium lewat verifikasi Magic Link yang dikirim ke email kamu.",
  },
  {
    num: "02",
    q: "Apakah benar-benar gratis?",
    a: "Ya, 100% gratis untuk komunitas kreator dan dilarang keras untuk diperjualbelikan.",
  },
  {
    num: "03",
    q: "Bagaimana jika server utama sibuk?",
    a: "Sistem otomatis melakukan failover 3 tingkat: Theresa API → Kyzz API → Nimzz Gateway secara transparan.",
  },
  {
    num: "04",
    q: "Berapa lama proses aktivasinya?",
    a: "Umumnya di bawah 2 menit: kirim email, salin link di folder Spam, lalu tempel untuk verifikasi instan.",
  },
];

function Home() {
  return (
    <>
      <WelcomeModal />

      {/* Editorial Studio Hero */}
      <section className="relative overflow-hidden pt-10 pb-14 sm:pt-16 sm:pb-20">
        <HeroAmbientBackdrop />

        <div className="container-page relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="animate-fade-up lg:col-span-6">
              <SectionIndex
                index="01"
                label="Layanan Gratis"
                detail="Unofficial · Dibuat oleh Nimzz"
              />

              <h1
                className="mt-5 font-display font-semibold tracking-tight text-foreground"
                style={{ fontSize: "clamp(2.35rem, 4.4vw, 3.65rem)", lineHeight: 1.07 }}
              >
                Alight Motion{" "}
                <span className="relative inline-block text-primary">
                  Premium Creator
                  <BezierAccentUnderline className="mt-0.5" />
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-[17px]">
                Aktivasi Alight Motion Pro secara mandiri dengan panduan langkah demi langkah yang
                jernih, proteksi privasi otomatis, dan dukungan failover 3 server tanpa perlu
                password akun.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="motion-press gap-2.5 rounded-xl px-6 shadow-soft">
                  <Link to="/aktivasi">
                    <KeyframeDiamondIcon className="h-3.5 w-3.5" />
                    <span>Mulai Aktivasi</span>
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="motion-press gap-2 rounded-xl bg-card/85 px-5"
                >
                  <Link to="/testimoni">
                    <i className="fa-solid fa-vector-square text-xs text-primary" aria-hidden="true" />
                    <span>Live Testimoni</span>
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="ghost"
                  className="motion-press gap-2 rounded-xl px-4 text-muted-foreground hover:text-foreground"
                >
                  <Link to="/panduan">
                    <i className="fa-solid fa-book-open text-xs" aria-hidden="true" />
                    <span>Panduan</span>
                  </Link>
                </Button>
              </div>

              {/* Compact Trust & Telemetry Strip */}
              <div className="mt-8 space-y-4 border-t border-border pt-6">
                <ApiStatusDot />

                <dl className="grid grid-cols-3 gap-3 pt-1">
                  {heroHighlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-border bg-card/75 px-3 py-2.5 backdrop-blur-xs"
                    >
                      <dt className="text-xs font-semibold text-foreground">{item.label}</dt>
                      <dd className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                        {item.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="animate-fade-up stagger-2 lg:col-span-6">
              <MotionStageFrame>
                <img
                  src={siteConfig.thumbnail}
                  alt="Tampilan ilustrasi aplikasi Alight Motion dengan status premium aktif"
                  width={1280}
                  height={800}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.025]"
                />
              </MotionStageFrame>
            </div>
          </div>
        </div>
      </section>

      <KeyframeDivider label="ALUR INSTAN" />

      {/* Ringkasan Alur 3 Langkah + 3-Tier Gateway Status */}
      <section aria-labelledby="journey-title" className="container-page section-pad">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <SectionIndex index="02" label="Alur Aktivasi" detail="3 Langkah Inti" />
              <h2 id="journey-title" className="mt-3 text-2xl font-semibold sm:text-3xl">
                Dirancang Cepat &amp; Mudah untuk Pemula
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Tidak perlu memahami coding, terminal, ataupun API. Ikuti tiga tahapan utama ini
                dan sistem mengurus seluruh routing verifikasi di latar belakang.
              </p>
            </div>
            <Button asChild variant="outline" size="sm" className="motion-press w-fit gap-2">
              <Link to="/status">
                <i className="fa-solid fa-server text-xs text-primary" aria-hidden="true" />
                <span>Pantau 3 Gateway</span>
              </Link>
            </Button>
          </div>
        </Reveal>

        <ol className="mt-8 grid gap-5 md:grid-cols-3">
          {quickJourney.map((item, idx) => (
            <li key={item.step} className="h-full">
              <Reveal delay={idx * 80} className="h-full">
                <SpotlightSurface className="relative flex h-full flex-col justify-between p-6">
                  <CornerBrackets className="text-primary/20" />
                  <div>
                    <div className="flex items-center justify-between">
                      {item.svg}
                      <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground">
                        {item.badge}
                      </span>
                    </div>
                    <p className="mt-5 font-mono text-xs font-semibold text-primary tabular-nums">
                      TAHAP {item.step}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                </SpotlightSurface>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={160} className="mt-6">
          <GatewayTopology compact />
        </Reveal>
      </section>

      <KeyframeDivider label="PERSIAPAN AWAL" />

      {/* Sebelum Mulai */}
      <section aria-labelledby="before-title" className="container-page section-pad">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <Reveal direction="left" className="lg:col-span-5">
            <SectionIndex index="03" label="Persiapan Awal" detail="4 Prasyarat" />
            <h2 id="before-title" className="mt-3 text-2xl font-semibold sm:text-3xl">
              Sebelum Mulai
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Siapkan empat hal sederhana ini agar proses verifikasi Magic Link berjalan lancar
              tanpa hambatan.
            </p>

            <div className="mt-6">
              <SignalPipeline compact />
            </div>

            <div className="mt-6">
              <Button asChild className="motion-press gap-2">
                <Link to="/aktivasi">
                  <span>Buka Konsol Aktivasi</span>
                  <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </Reveal>

          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {checklist.map((item, idx) => (
              <li key={item.num}>
                <Reveal delay={idx * 75} className="h-full">
                  <SpotlightSurface className="relative h-full p-5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 font-mono text-xs font-semibold text-primary tabular-nums">
                        {item.num}
                      </span>
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-primary">
                        <i className={`${item.icon} text-xs`} aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                  </SpotlightSurface>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <KeyframeDivider label="INFORMASI DASAR" />

      {/* Penjelasan Singkat */}
      <section aria-labelledby="quick-title" className="container-page section-pad">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionIndex index="03B" label="Informasi Dasar" detail="Ringkasan Cepat" />
              <h2 id="quick-title" className="mt-3 text-2xl font-semibold sm:text-3xl">
                Penjelasan Singkat
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button asChild variant="outline" size="sm" className="motion-press gap-2">
                <Link to="/troubleshooting">
                  <i className="fa-solid fa-screwdriver-wrench text-xs text-primary" aria-hidden="true" />
                  <span>Email tidak masuk?</span>
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm" className="motion-press gap-2">
                <Link to="/status">
                  <i className="fa-solid fa-server text-xs text-primary" aria-hidden="true" />
                  <span>Cek API Status</span>
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm" className="motion-press gap-2">
                <Link to="/sistem">
                  <i className="fa-solid fa-gears text-xs text-primary" aria-hidden="true" />
                  <span>Tentang Sistem</span>
                </Link>
              </Button>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {quickAnswers.map((item, idx) => (
            <Reveal key={item.q} delay={idx * 75}>
              <SpotlightSurface className="h-full p-6">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-primary/25 bg-primary/10 font-mono text-[11px] font-semibold text-primary tabular-nums">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{item.q}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                  </div>
                </div>
              </SpotlightSurface>
            </Reveal>
          ))}
        </div>
      </section>

      <AfterSuccess />
      <Disclaimer />
    </>
  );
}

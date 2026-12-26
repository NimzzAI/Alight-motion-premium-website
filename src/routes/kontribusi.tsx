import { createFileRoute } from "@tanstack/react-router";

import { Reveal, SectionIndex, SpotlightSurface } from "@/components/site/MotionPrimitives";
import { CornerBrackets } from "@/components/site/StudioDecor";
import { buildPageSeo, siteConfig } from "@/config/site";

const description =
  "Profil pengembang & halaman kontribusi Nimzz — pembuat dan pengelola layanan komunitas Alight Motion Premium Creator.";

const socialLinks = [
  {
    label: "Saluran WhatsApp",
    handle: "Update & Info Layanan",
    icon: "fa-brands fa-whatsapp",
    href: "https://whatsapp.com/channel/0029VbBhZWdGJP8HlbGaE63Q",
  },
  {
    label: "TikTok",
    handle: "@nimzz_bocil_pokemon",
    icon: "fa-brands fa-tiktok",
    href: "https://tiktok.com/@nimzz_bocil_pokemon",
  },
  {
    label: "Telegram",
    handle: "@Nimzz4",
    icon: "fa-brands fa-telegram",
    href: "https://t.me/Nimzz4",
  },
  {
    label: "GitHub",
    handle: "Nimzz-pemboy",
    icon: "fa-brands fa-github",
    href: "https://github.com/Nimzz-pemboy",
  },
];

export const Route = createFileRoute("/kontribusi")({
  head: () =>
    buildPageSeo({
      title: "Profil & Kontribusi Nimzz — Alight Motion Premium Creator",
      description,
      path: "/kontribusi",
    }),
  component: KontribusiPage,
});

function KontribusiPage() {
  return (
    <section className="container-page pt-8 pb-16 sm:pt-12">
      <div className="animate-fade-up relative overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
        <div className="relative h-48 w-full overflow-hidden bg-surface sm:h-64">
          <img
            src="/banner.jpg"
            alt="Banner profil Nimzz"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <CornerBrackets className="text-white/55" />
          <div className="absolute right-6 bottom-4 hidden rounded-full border border-white/20 bg-black/40 px-3 py-1 font-mono text-[11px] text-white/90 backdrop-blur-xs sm:block">
            PENGEMBANG &amp; PENGELOLA UTAMA
          </div>
        </div>

        <div className="px-6 pb-8 sm:px-10 sm:pb-10">
          <div className="relative -mt-14 flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="relative h-28 w-28 overflow-hidden rounded-2xl border-4 border-card bg-surface shadow-lift">
              <img
                src="/avatar.jpg"
                alt="Avatar Nimzz"
                width={736}
                height={736}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-foreground">
                <i className="fa-solid fa-code text-primary" aria-hidden="true" />
                Founder &amp; Developer
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1">
                Inisiatif Komunitas
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-success">
                100% Gratis
              </span>
            </div>
          </div>

          <div className="mt-6 max-w-2xl">
            <SectionIndex index="PROFIL KREATOR" label="Pembuat & Pengelola Layanan" />
            <h1 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">Nimzz</h1>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Terima kasih telah menggunakan {siteConfig.siteName}. Seluruh infrastruktur halaman
              ini — mulai dari alur aktivasi terpandu 3-tier failover, dokumentasi pemula, papan
              canvas testimoni, hingga asisten Nimzz AI — dirancang dan dirawat secara independen
              oleh {siteConfig.author} untuk mempermudah komunitas kreator.
            </p>
          </div>
        </div>
      </div>

      <Reveal delay={80} className="mt-8">
        <div className="mb-4">
          <p className="font-mono text-xs text-muted-foreground">JEJARING RESMI</p>
          <h2 className="mt-1 text-xl font-semibold text-foreground">Terhubung dengan Nimzz</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {socialLinks.map((link, idx) => (
            <Reveal key={link.label} delay={idx * 70}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full"
              >
                <SpotlightSurface className="flex h-full flex-col justify-between p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-foreground transition-colors group-hover:border-primary/40 group-hover:text-primary">
                      <i className={`${link.icon} text-lg`} aria-hidden="true" />
                    </div>
                    <i
                      className="fa-solid fa-arrow-up-right-from-square text-xs text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-5">
                    <p className="text-sm font-semibold text-foreground">{link.label}</p>
                    <p className="mt-0.5 font-mono text-xs text-muted-foreground">{link.handle}</p>
                  </div>
                </SpotlightSurface>
              </a>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

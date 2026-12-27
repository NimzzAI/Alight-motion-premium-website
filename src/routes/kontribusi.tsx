import { createFileRoute } from "@tanstack/react-router";

import { buildPageSeo, siteConfig } from "@/config/site";

const description =
  "Profil pengembang & halaman kontribusi Nimzz — pembuat dan pengelola layanan komunitas Alight Motion Premium Creator.";

const socialLinks = [
  {
    label: "Saluran WhatsApp",
    handle: "Update dan info layanan",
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
    <section className="container-page pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div className="ink-paper overflow-hidden">
        <figure className="m-0 h-48 w-full border-b border-rule bg-paper-2 sm:h-64">
          <img
            src="/banner.jpg"
            alt="Banner profil Nimzz"
            width={1500}
            height={500}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </figure>

        <div className="p-6 sm:p-10">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-5">
              <div className="-mt-16 h-24 w-24 shrink-0 overflow-hidden rounded-card border-2 border-paper bg-paper-2 sm:-mt-20 sm:h-28 sm:w-28">
                <img
                  src="/avatar.jpg"
                  alt="Avatar Nimzz"
                  width={736}
                  height={736}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <h1
                  className="editorial-heading text-ink"
                  style={{ fontSize: "var(--text-display-s)" }}
                >
                  Nimzz
                </h1>
                <p className="mt-1 text-sm text-ink-muted">Pembuat dan pengelola layanan</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="ink-tag ink-tag--on">Founder dan Developer</span>
              <span className="ink-tag ink-tag--out">Inisiatif Komunitas</span>
              <span className="ink-tag ink-tag--in">100% Gratis</span>
            </div>
          </div>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-2">
            Terima kasih telah menggunakan {siteConfig.siteName}. Seluruh infrastruktur halaman ini,
            mulai dari alur aktivasi terpandu 3-tier failover, dokumentasi pemula, papan canvas
            testimoni, hingga asisten Nimzz AI, dirancang dan dirawat secara independen oleh{" "}
            {siteConfig.author} untuk mempermudah komunitas kreator.
          </p>
        </div>
      </div>

      <div className="mt-14">
        <h2 className="editorial-heading text-ink" style={{ fontSize: "var(--text-section)" }}>
          Terhubung dengan Nimzz
        </h2>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="ink-well ink-tile-link flex h-full flex-col justify-between p-5 no-underline"
              >
                <div className="flex items-center justify-between text-ink">
                  <i className={`${link.icon} text-lg`} aria-hidden="true" />
                  <i
                    className="fa-solid fa-arrow-up-right-from-square text-xs text-ink-muted"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-6">
                  <p className="text-base font-semibold text-ink">{link.label}</p>
                  <p className="mt-1 text-sm text-ink-muted">{link.handle}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

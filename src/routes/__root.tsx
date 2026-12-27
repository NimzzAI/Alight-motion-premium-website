import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportError } from "../lib/error-reporting";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { BottomNav } from "@/components/site/BottomNav";
import { NimzzAI } from "@/components/site/NimzzAI";
import { ScrollProgressBar } from "@/components/site/MotionPrimitives";
import { Toaster } from "@/components/ui/sonner";
import { siteConfig, absoluteUrl } from "@/config/site";

function NotFoundComponent() {
  return (
    <div className="container-page flex min-h-[70dvh] items-center justify-center py-16">
      <div className="ink-well w-full max-w-md p-8">
        <p className="mono-num text-sm text-ink-muted">404</p>
        <h1 className="mt-2 text-2xl font-bold text-ink">Halaman tidak ditemukan</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-2">
          Halaman yang kamu cari tidak tersedia atau sudah dipindahkan.
        </p>
        <div className="mt-6">
          <Link to="/" className="ink-btn ink-btn--primary">
            <i className="fa-solid fa-arrow-left text-xs" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="container-page flex min-h-[70dvh] items-center justify-center py-16">
      <div className="ink-well w-full max-w-md p-8">
        <h1 className="text-2xl font-bold text-ink">Halaman gagal dimuat</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-2">
          Terjadi kendala saat menyiapkan halaman ini. Coba muat ulang atau kembali ke beranda.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="ink-btn ink-btn--primary"
          >
            <i className="fa-solid fa-rotate-right text-xs" aria-hidden="true" />
            <span>Coba Lagi</span>
          </button>
          <a href="/" className="ink-btn">
            <i className="fa-solid fa-house text-xs" aria-hidden="true" />
            <span>Beranda</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: siteConfig.title },
      { name: "description", content: siteConfig.description },
      { name: "keywords", content: siteConfig.keywords },
      { name: "author", content: siteConfig.author },
      { name: "creator", content: siteConfig.author },
      { name: "publisher", content: siteConfig.author },
      { name: "application-name", content: siteConfig.siteName },
      { name: "apple-mobile-web-app-title", content: siteConfig.shortName },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "default" },
      { name: "format-detection", content: "telephone=no" },
      { name: "theme-color", content: "#fafaf8" },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { property: "og:site_name", content: siteConfig.siteName },
      { property: "og:type", content: "website" },
      { property: "og:title", content: siteConfig.title },
      { property: "og:description", content: siteConfig.description },
      { property: "og:url", content: absoluteUrl("/") },
      { property: "og:image", content: absoluteUrl(siteConfig.ogImage) },
      { property: "og:image:secure_url", content: absoluteUrl(siteConfig.ogImage) },
      { property: "og:image:alt", content: siteConfig.title },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "640" },
      { property: "og:locale", content: siteConfig.locale },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: siteConfig.title },
      { name: "twitter:description", content: siteConfig.description },
      { name: "twitter:image", content: absoluteUrl(siteConfig.ogImage) },
      { name: "twitter:image:alt", content: siteConfig.title },
      { name: "twitter:creator", content: siteConfig.telegramHandle },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "canonical", href: absoluteUrl("/") },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "shortcut icon", href: "/favicon.ico" },
      { rel: "apple-touch-icon", href: siteConfig.logo },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Epilogue:wght@400;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap",
      },
      {
        rel: "stylesheet",
        href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": `${absoluteUrl("/")}#website`,
          name: siteConfig.siteName,
          alternateName: siteConfig.shortName,
          url: absoluteUrl("/"),
          description: siteConfig.description,
          inLanguage: "id-ID",
          publisher: {
            "@type": "Organization",
            "@id": `${absoluteUrl("/")}#organization`,
            name: siteConfig.author,
            url: absoluteUrl("/"),
            logo: {
              "@type": "ImageObject",
              url: absoluteUrl(siteConfig.logo),
            },
            sameAs: [
              "https://github.com/Nimzz-pemboy",
              "https://t.me/Nimzz4",
              "https://tiktok.com/@nimzz_bocil_pokemon",
              "https://whatsapp.com/channel/0029VbBhZWdGJP8HlbGaE63Q",
            ],
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "@id": `${absoluteUrl("/")}#webapp`,
          name: siteConfig.siteName,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "All",
          browserRequirements: "Requires JavaScript and modern HTML5 browser",
          url: absoluteUrl("/"),
          image: absoluteUrl(siteConfig.ogImage),
          screenshot: absoluteUrl(siteConfig.thumbnail),
          description: siteConfig.description,
          inLanguage: "id-ID",
          isAccessibleForFree: true,
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
          },
          author: {
            "@type": "Person",
            name: siteConfig.author,
            url: siteConfig.authorUrl,
          },
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="id" data-mode="light" className="overflow-x-clip" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("amp-studio-theme");var m=document.querySelector('meta[name="theme-color"]');if(t==="dark"){document.documentElement.dataset.mode="dark";document.documentElement.classList.add("dark");if(m)m.setAttribute("content","#111110");}else{document.documentElement.dataset.mode="light";document.documentElement.classList.remove("dark");if(m)m.setAttribute("content","#fafaf8");}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="overflow-x-clip">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useLocation({ select: (location) => location.pathname });
  const initialPathRef = useRef(pathname);
  const shouldAnimate = pathname !== initialPathRef.current;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-dvh flex-col bg-paper text-ink">
        <a className="skip" href="#main">
          Lewati ke konten utama
        </a>
        <ScrollProgressBar />
        <Navbar />
        <main id="main" className="flex-1">
          <div key={pathname} className={shouldAnimate ? "animate-page-enter" : undefined}>
            <Outlet />
          </div>
        </main>
        <Footer />
        <BottomNav />
      </div>
      <NimzzAI />
      <Toaster />
    </QueryClientProvider>
  );
}

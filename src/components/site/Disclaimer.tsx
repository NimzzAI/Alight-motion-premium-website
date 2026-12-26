import { Reveal, SpotlightSurface } from "@/components/site/MotionPrimitives";
import { CornerBrackets, ProShieldEmblem } from "@/components/site/StudioDecor";

const clauses = [
  {
    icon: "fa-solid fa-code-branch",
    title: "Layanan Unofficial",
    body: "Website ini merupakan layanan unofficial yang dibuat oleh Nimzz dan bukan merupakan website resmi Alight Motion atau Alight Creative.",
  },
  {
    icon: "fa-solid fa-ban",
    title: "Gratis & Anti-Resale",
    body: "Seluruh fitur disediakan secara gratis untuk komunitas kreator dan dilarang keras untuk diperjualbelikan kembali.",
  },
  {
    icon: "fa-solid fa-server",
    title: "Multi-Gateway Failover",
    body: "Ketersediaan layanan didukung sistem failover otomatis 3 server (Theresa API, Kyzz API, Nimzz Gateway), namun tetap bergantung pada layanan pihak ketiga.",
  },
];

export function Disclaimer() {
  return (
    <section aria-labelledby="disclaimer-title" className="container-page pb-8">
      <Reveal>
        <SpotlightSurface className="relative p-6 sm:p-8" interactive={false}>
          <CornerBrackets className="text-primary/25" />

          <div className="relative z-10 flex flex-col justify-between gap-3 border-b border-border pb-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <ProShieldEmblem className="h-9 w-9 shrink-0" />
              <div>
                <h2 id="disclaimer-title" className="text-base font-semibold text-foreground">
                  Transparansi &amp; Disclaimer
                </h2>
                <p className="font-mono text-[11px] text-muted-foreground">
                  KEBIJAKAN LAYANAN KOMUNITAS
                </p>
              </div>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] text-muted-foreground tabular-nums">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
              INFORMASI RESMI
            </span>
          </div>

          <div className="relative z-10 mt-6 grid gap-5 sm:grid-cols-3">
            {clauses.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-xl border border-border bg-surface/50 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold text-primary tabular-nums">
                    0{idx + 1}
                  </span>
                  <i className={`${item.icon} text-xs text-primary`} aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-sm font-semibold text-foreground">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            ))}
          </div>
        </SpotlightSurface>
      </Reveal>
    </section>
  );
}

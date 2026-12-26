import { CornerBrackets } from "@/components/site/StudioDecor";
import { GATEWAY_CONFIG, type GatewayId } from "@/config/api";
import { useApiHealth } from "@/hooks/use-api-status";

const ORDER: GatewayId[] = ["theresav", "kyu", "legacy"];

export function GatewayTopology({ compact = false }: { compact?: boolean }) {
  const { data, isPending } = useApiHealth();

  const gateways = ORDER.map((id) => {
    const live = data?.gateways?.find((g) => g.id === id);
    const fallbackCfg = GATEWAY_CONFIG[id];
    return {
      id,
      priority: live?.priority ?? fallbackCfg.priority,
      label: live?.label ?? fallbackCfg.label,
      tierLabel: live?.tierLabel ?? fallbackCfg.tierLabel,
      online: live?.online ?? false,
      configured: live?.configured ?? id === "legacy",
      latencyMs: live?.latencyMs,
      note: live?.note,
    };
  });

  const activeId = data?.activeGatewayId;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-soft sm:p-6">
      <CornerBrackets className="text-primary/25" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary">
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="4" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="16" cy="4.5" r="2.2" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="16" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="16" cy="15.5" r="2.2" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M6.2 10H13.8M6.2 10C9.5 10 9.8 4.5 13.8 4.5M6.2 10C9.5 10 9.8 15.5 13.8 15.5"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>
          </span>
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-wide text-primary uppercase">
              3-Tier Auto-Failover Routing
            </p>
            <h3 className="text-sm font-semibold text-foreground sm:text-base">
              Arsitektur Multi-Gateway Aktivasi
            </h3>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-muted-foreground tabular-nums">
          <span
            className={`h-2 w-2 rounded-full ${
              isPending ? "bg-warning" : data?.online ? "bg-success" : "bg-destructive"
            }`}
          />
          <span>
            {isPending
              ? "Memindai 3 server..."
              : data?.activeGateway
                ? `Aktif: ${data.activeGateway}`
                : "Semua Gateway Offline"}
          </span>
        </span>
      </div>

      {/* SVG Routing Connector Diagram (Desktop) */}
      {!compact && (
        <div className="relative z-10 mt-5 hidden md:block" aria-hidden="true">
          <svg className="h-12 w-full" viewBox="0 0 760 48" fill="none" preserveAspectRatio="none">
            <path
              d="M126 46 V 24 H 380 V 46"
              stroke="var(--border)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M380 24 H 634 V 46"
              stroke="var(--border)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M380 2 V 24" stroke="var(--primary)" strokeWidth="1.8" />
            <path
              d="M126 46 V 24 H 380 V 46"
              stroke="var(--primary)"
              strokeWidth="1.6"
              strokeDasharray="6 8"
              className="animate-dash-flow"
            />
            <path
              d="M380 24 H 634 V 46"
              stroke="var(--emerald-signal)"
              strokeWidth="1.5"
              strokeDasharray="6 8"
              className="animate-dash-flow"
            />
            <g transform="translate(380 24) rotate(45)">
              <rect
                x="-5"
                y="-5"
                width="10"
                height="10"
                rx="1.5"
                fill="var(--card)"
                stroke="var(--primary)"
                strokeWidth="1.6"
              />
            </g>
          </svg>
        </div>
      )}

      {/* 3 Gateway Cards */}
      <ol
        className={`relative z-10 grid gap-3 ${compact ? "mt-4 sm:grid-cols-3" : "mt-4 md:mt-0 md:grid-cols-3"}`}
        aria-label="Urutan prioritas gateway API"
      >
        {gateways.map((gw) => {
          const isActive = activeId === gw.id && gw.online;
          return (
            <li
              key={gw.id}
              className={`relative rounded-xl border p-4 transition-colors ${
                isActive
                  ? "border-primary/45 bg-primary/[0.04]"
                  : "border-border bg-surface/55"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-primary uppercase">
                  <span>Tier 0{gw.priority}</span>
                  <span aria-hidden="true" className="text-border">
                    ·
                  </span>
                  <span className="text-muted-foreground">{gw.tierLabel}</span>
                </span>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                    isPending
                      ? "bg-muted text-muted-foreground"
                      : gw.online
                        ? "bg-success/12 text-success"
                        : !gw.configured
                          ? "bg-warning/15 text-warning-foreground"
                          : "bg-destructive/12 text-destructive"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isPending
                        ? "bg-muted-foreground"
                        : gw.online
                          ? "bg-success"
                          : !gw.configured
                            ? "bg-warning"
                            : "bg-destructive"
                    }`}
                  />
                  <span>
                    {isPending
                      ? "Cek"
                      : gw.online
                        ? isActive
                          ? "Utama"
                          : "Siaga"
                        : !gw.configured
                          ? "Env Key"
                          : "Offline"}
                  </span>
                </span>
              </div>

              <div className="mt-2.5 flex items-baseline justify-between gap-2">
                <p className="font-display text-sm font-semibold text-foreground">{gw.label}</p>
                {typeof gw.latencyMs === "number" && (
                  <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                    {gw.latencyMs} ms
                  </span>
                )}
              </div>

              {!compact && gw.note && (
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{gw.note}</p>
              )}
            </li>
          );
        })}
      </ol>

      {!compact && (
        <p className="relative z-10 mt-4 flex items-center gap-2 text-xs text-muted-foreground">
          <i className="fa-solid fa-shuffle text-primary" aria-hidden="true" />
          <span>
            Permintaan selalu dimulai dari <strong className="text-foreground">Theresa API</strong>.
            Jika sedang penuh atau gangguan, sistem otomatis beralih ke{" "}
            <strong className="text-foreground">Kyzz API</strong> lalu{" "}
            <strong className="text-foreground">Nimzz Gateway</strong> tanpa perlu ulang dari awal.
          </span>
        </p>
      )}
    </div>
  );
}

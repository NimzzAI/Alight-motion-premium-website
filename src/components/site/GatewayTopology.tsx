import { GATEWAY_CONFIG, type GatewayId } from "@/config/api";
import { useApiHealth } from "@/hooks/use-api-status";

const ORDER: GatewayId[] = ["node1", "node2", "node3"];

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
      configured: live?.configured ?? id === "node3",
      latencyMs: live?.latencyMs,
      note: live?.note,
    };
  });

  const activeId = data?.activeGatewayId;

  const overallTag = isPending
    ? { cls: "ink-tag ink-tag--out", text: "Memindai 3 node…" }
    : data?.online
      ? { cls: "ink-tag ink-tag--in", text: "Sistem aktif" }
      : { cls: "ink-tag ink-tag--err", text: "Semua node offline" };

  if (compact) {
    return (
      <div className="ink-well flex h-full flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
            <h3 className="font-display text-xl font-bold tracking-[-0.03em] text-ink">
              Status 3 Gateway
            </h3>
            <span className={overallTag.cls}>{overallTag.text}</span>
          </div>

          <ol className="ink-ruled" aria-label="Urutan prioritas node server">
            {gateways.map((gw) => {
              const isActive = activeId === gw.id && gw.online;
              const pillClass = isPending
                ? "ink-tag ink-tag--out"
                : gw.online
                  ? isActive
                    ? "ink-tag ink-tag--in"
                    : "ink-tag"
                  : !gw.configured
                    ? "ink-tag ink-tag--out"
                    : "ink-tag ink-tag--err";

              const pillText = isPending
                ? "Cek"
                : gw.online
                  ? isActive
                    ? "Aktif"
                    : "Siaga"
                  : !gw.configured
                    ? "Siaga"
                    : "Offline";

              return (
                <li
                  key={gw.id}
                  className="flex items-center justify-between gap-3 py-3.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">{gw.label}</p>
                    <p className="text-xs text-ink-muted">
                      Tier {gw.priority} ({gw.tierLabel})
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    {typeof gw.latencyMs === "number" && (
                      <span className="mono-num text-xs text-ink-muted">{gw.latencyMs} ms</span>
                    )}
                    <span className={pillClass}>{pillText}</span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-ink-muted">
          Failover otomatis memilih server tercepat dan berpindah ke cadangan bila node utama sibuk.
        </p>
      </div>
    );
  }

  return (
    <div className="ink-well p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3 pb-5">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink">
            Infrastruktur Server Aktivasi
          </h2>
          <p className="mt-1 text-sm text-ink-2">
            Urutan failover otomatis tiga server dari prioritas utama hingga cadangan.
          </p>
        </div>
        <span className={overallTag.cls}>{overallTag.text}</span>
      </div>

      <ol
        className="ink-ruled grid gap-0 md:grid-cols-3 md:divide-x md:divide-rule"
        aria-label="Urutan prioritas node server"
      >
        {gateways.map((gw, idx) => {
          const isActive = activeId === gw.id && gw.online;
          const pillClass = isPending
            ? "ink-tag ink-tag--out"
            : gw.online
              ? isActive
                ? "ink-tag ink-tag--in"
                : "ink-tag"
              : !gw.configured
                ? "ink-tag ink-tag--out"
                : "ink-tag ink-tag--err";

          const pillText = isPending
            ? "Cek"
            : gw.online
              ? isActive
                ? "Aktif"
                : "Siaga"
              : !gw.configured
                ? "Siaga"
                : "Offline";

          return (
            <li
              key={gw.id}
              className={`py-5 md:border-b-0 ${idx === 0 ? "md:pr-6" : idx === 1 ? "md:px-6" : "md:pl-6"}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm text-ink-muted">
                  Tier <span className="mono-num font-medium text-ink">0{gw.priority}</span>{" "}
                  ({gw.tierLabel})
                </span>
                <span className={pillClass}>{pillText}</span>
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-2">
                <p className="font-display text-lg font-bold text-ink">{gw.label}</p>
                {typeof gw.latencyMs === "number" && (
                  <span className="mono-num text-sm text-ink-muted">{gw.latencyMs} ms</span>
                )}
              </div>

              {gw.note && <p className="mt-2 text-sm leading-relaxed text-ink-2">{gw.note}</p>}
            </li>
          );
        })}
      </ol>

      <p className="mt-5 border-t border-rule pt-4 text-sm text-ink-2">
        Sistem secara otomatis memilih node tercepat dan berpindah ke server cadangan apabila node
        utama sedang sibuk, tanpa kamu perlu mengulang dari awal.
      </p>
    </div>
  );
}

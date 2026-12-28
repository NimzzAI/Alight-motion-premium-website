import { GATEWAY_CONFIG, GATEWAY_IDS, type GatewayId } from "@/config/api";
import { useApiHealth } from "@/hooks/use-api-status";

interface ProviderSelectorProps {
  value: GatewayId;
  onChange: (provider: GatewayId) => void;
  disabled?: boolean;
  compact?: boolean;
  lockedNotice?: string | undefined;
}

export function ProviderSelector({
  value,
  onChange,
  disabled = false,
  compact = false,
  lockedNotice,
}: ProviderSelectorProps) {
  const { data, isPending, isFetching, refetch } = useApiHealth();

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-ink">Pilih Provider Server</p>
          {!compact && (
            <p className="mt-0.5 text-xs text-ink-muted">
              Kirim dan verifikasi link akan diproses di provider yang sama agar Magic Link tidak
              bentrok.
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => void refetch()}
          disabled={isFetching}
          className="ink-link inline-flex items-center gap-1.5 text-xs disabled:opacity-50"
        >
          <i
            className={
              isFetching ? "fa-solid fa-spinner fa-spin text-[11px]" : "fa-solid fa-rotate-right text-[11px]"
            }
            aria-hidden="true"
          />
          <span>{isFetching ? "Mengecek…" : "Cek status"}</span>
        </button>
      </div>

      <div
        role="radiogroup"
        aria-label="Pilih provider server aktivasi"
        className="grid gap-2.5 sm:grid-cols-3"
      >
        {GATEWAY_IDS.map((id) => {
          const cfg = GATEWAY_CONFIG[id];
          const live = data?.gateways?.find((g) => g.id === id);
          const selected = value === id;
          const online = live?.online ?? false;
          const configured = live?.configured ?? id === "node3";
          const latencyMs = live?.latencyMs;

          const statusTag = isPending
            ? { cls: "ink-tag ink-tag--out", text: "Cek…" }
            : online
              ? { cls: "ink-tag ink-tag--in", text: "Online" }
              : !configured
                ? { cls: "ink-tag ink-tag--out", text: "Siaga" }
                : { cls: "ink-tag ink-tag--err", text: "Offline" };

          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={selected}
              disabled={disabled}
              onClick={() => onChange(id)}
              className={`motion-press flex flex-col justify-between gap-2.5 rounded-control border p-3.5 text-left transition-colors ${
                selected
                  ? "border-ink bg-paper-2 ring-1 ring-ink"
                  : "border-rule bg-paper hover:border-ink-2 hover:bg-paper-2"
              } disabled:cursor-not-allowed disabled:opacity-60`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
                  <span
                    className={`inline-flex h-4 w-4 items-center justify-center rounded-full border ${
                      selected
                        ? "border-ink bg-ink text-paper"
                        : "border-rule bg-paper text-transparent"
                    }`}
                    aria-hidden="true"
                  >
                    <i className="fa-solid fa-check text-[9px]" />
                  </span>
                  <span>Provider {cfg.priority}</span>
                </span>
                <span className={statusTag.cls}>{statusTag.text}</span>
              </div>

              <div>
                <p className="font-display text-sm font-bold text-ink">{cfg.label}</p>
                <div className="mt-0.5 flex items-center justify-between gap-2 text-xs text-ink-muted">
                  <span>{cfg.tierLabel}</span>
                  {typeof latencyMs === "number" && online && (
                    <span className="mono-num text-[11px]">{latencyMs} ms</span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {lockedNotice && <p className="text-xs leading-relaxed text-warning-foreground">{lockedNotice}</p>}
    </div>
  );
}

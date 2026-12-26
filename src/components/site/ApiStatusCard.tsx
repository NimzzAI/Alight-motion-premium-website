import { SpotlightSurface } from "@/components/site/MotionPrimitives";
import { CornerBrackets } from "@/components/site/StudioDecor";
import { Button } from "@/components/ui/button";
import { formatTime, formatUptime, useApiHealth } from "@/hooks/use-api-status";

export function ApiStatusCard() {
  const { data, isFetching, refetch } = useApiHealth();
  const online = data?.online === true;
  const gateways = data?.gateways ?? [];
  const onlineCount = gateways.filter((g) => g.online).length;

  return (
    <SpotlightSurface className="relative p-6" interactive={false}>
      <CornerBrackets className="text-primary/25" />

      <div className="relative z-10 flex items-center justify-between border-b border-border pb-4">
        <div>
          <p className="font-mono text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
            Status Server
          </p>
          <p className="mt-1 flex items-center gap-2.5 text-xl font-semibold text-foreground">
            <span className="relative flex h-3 w-3 shrink-0" aria-hidden="true">
              {online && (
                <span className="animate-pulse-ring absolute inset-0 rounded-full bg-success" />
              )}
              <span
                className={`relative h-3 w-3 rounded-full ${
                  online ? "bg-success" : "bg-destructive"
                }`}
              />
            </span>
            <span>{online ? "Operasional" : "Offline"}</span>
          </p>
        </div>

        <span className="rounded-lg border border-primary/25 bg-primary/10 px-2.5 py-1 font-mono text-xs font-semibold text-primary tabular-nums">
          {onlineCount}/3 Aktif
        </span>
      </div>

      {online ? (
        <dl className="relative z-10 mt-4 divide-y divide-border/70 text-sm">
          <div className="flex items-center justify-between py-2.5">
            <dt className="flex items-center gap-2 text-muted-foreground">
              <i className="fa-solid fa-route w-4 text-center text-xs text-primary" aria-hidden="true" />
              <span>Routing</span>
            </dt>
            <dd className="font-mono text-xs font-semibold text-foreground">
              Auto-Failover 3 Node
            </dd>
          </div>
          <div className="flex items-center justify-between py-2.5">
            <dt className="flex items-center gap-2 text-muted-foreground">
              <i className="fa-solid fa-code-commit w-4 text-center text-xs" aria-hidden="true" />
              <span>Version</span>
            </dt>
            <dd className="font-mono text-xs font-medium text-foreground tabular-nums">
              v{data?.version ?? "2.0.0"}
            </dd>
          </div>
          <div className="flex items-center justify-between py-2.5">
            <dt className="flex items-center gap-2 text-muted-foreground">
              <i className="fa-regular fa-clock w-4 text-center text-xs" aria-hidden="true" />
              <span>Uptime</span>
            </dt>
            <dd className="font-mono text-xs font-medium text-foreground tabular-nums">
              {formatUptime(data?.uptime)}
            </dd>
          </div>
          <div className="flex items-center justify-between py-2.5">
            <dt className="flex items-center gap-2 text-muted-foreground">
              <i className="fa-solid fa-stopwatch w-4 text-center text-xs" aria-hidden="true" />
              <span>Dicek</span>
            </dt>
            <dd className="font-mono text-xs font-medium text-foreground tabular-nums">
              {formatTime(data?.checkedAt)}
            </dd>
          </div>
        </dl>
      ) : (
        <div className="relative z-10 mt-4 rounded-xl border border-destructive/35 bg-destructive/10 p-3.5 text-sm leading-relaxed text-foreground">
          <p className="flex items-start gap-2.5">
            <i
              className="fa-solid fa-plug-circle-xmark mt-0.5 text-destructive"
              aria-hidden="true"
            />
            <span>
              Seluruh node aktivasi sedang tidak dapat dihubungi. Periksa koneksi internet kamu,
              lalu tekan Refresh Status.
            </span>
          </p>
        </div>
      )}

      {gateways.length > 0 && (
        <ul className="relative z-10 mt-4 space-y-1.5 border-t border-border pt-4">
          {gateways.map((gw) => (
            <li
              key={gw.id}
              className="flex items-center justify-between rounded-lg border border-border/60 bg-surface/70 px-3 py-1.5 font-mono text-[11px]"
            >
              <span className="flex items-center gap-2 text-foreground">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    gw.online ? "bg-success" : !gw.configured ? "bg-warning" : "bg-destructive"
                  }`}
                />
                <span>{gw.label}</span>
              </span>
              <span className="text-muted-foreground tabular-nums">
                {gw.online
                  ? typeof gw.latencyMs === "number"
                    ? `${gw.latencyMs}ms`
                    : "Online"
                  : !gw.configured
                    ? "Siaga"
                    : "Offline"}
              </span>
            </li>
          ))}
        </ul>
      )}

      <Button
        variant="outline"
        className="motion-press relative z-10 mt-5 w-full gap-2 rounded-xl"
        onClick={() => void refetch()}
        disabled={isFetching}
      >
        <i
          className={isFetching ? "fa-solid fa-spinner fa-spin" : "fa-solid fa-rotate-right"}
          aria-hidden="true"
        />
        <span>{isFetching ? "Memeriksa Node..." : "Refresh Status"}</span>
      </Button>
    </SpotlightSurface>
  );
}

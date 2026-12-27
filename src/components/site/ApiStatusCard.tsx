import { Button } from "@/components/ui/button";
import { formatTime, formatUptime, useApiHealth } from "@/hooks/use-api-status";

export function ApiStatusCard() {
  const { data, isFetching, refetch } = useApiHealth();
  const online = data?.online === true;
  const gateways = data?.gateways ?? [];
  const onlineCount = gateways.filter((g) => g.online).length;

  return (
    <div className="ink-well p-6">
      <div className="flex items-start justify-between gap-3 border-b border-ink pb-4">
        <div>
          <p className="text-sm text-ink-muted">Status server</p>
          <p className="mt-1 font-display text-2xl font-bold tracking-[-0.03em] text-ink">
            {online ? "Operasional" : "Offline"}
          </p>
        </div>

        <span className={online ? "ink-tag ink-tag--in" : "ink-tag ink-tag--err"}>
          <span className="mono-num">{onlineCount}/3</span> aktif
        </span>
      </div>

      {online ? (
        <dl className="divide-y divide-rule text-sm">
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-ink-muted">Routing</dt>
            <dd className="font-semibold text-ink">Auto-Failover 3 Node</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-ink-muted">Versi</dt>
            <dd className="mono-num font-medium text-ink">v{data?.version ?? "2.0.0"}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-ink-muted">Uptime</dt>
            <dd className="mono-num font-medium text-ink">{formatUptime(data?.uptime)}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-ink-muted">Terakhir dicek</dt>
            <dd className="mono-num font-medium text-ink">{formatTime(data?.checkedAt)}</dd>
          </div>
        </dl>
      ) : (
        <div className="mt-4 border-l-2 border-destructive pl-3.5 text-sm leading-relaxed text-ink-2">
          Seluruh node aktivasi sedang tidak dapat dihubungi. Periksa koneksi internet kamu, lalu
          tekan Refresh Status.
        </div>
      )}

      {gateways.length > 0 && (
        <ul className="mt-5 divide-y divide-rule border-t border-rule pt-2">
          {gateways.map((gw) => (
            <li key={gw.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
              <span className="font-semibold text-ink">{gw.label}</span>
              <span className="mono-num text-xs text-ink-muted">
                {gw.online
                  ? typeof gw.latencyMs === "number"
                    ? `${gw.latencyMs} ms`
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
        type="button"
        variant="outline"
        className="mt-5 w-full"
        onClick={() => void refetch()}
        disabled={isFetching}
      >
        <i
          className={isFetching ? "fa-solid fa-spinner fa-spin" : "fa-solid fa-rotate-right"}
          aria-hidden="true"
        />
        <span>{isFetching ? "Memeriksa Node…" : "Refresh Status"}</span>
      </Button>
    </div>
  );
}

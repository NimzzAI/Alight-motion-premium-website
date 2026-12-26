import { useApiHealth } from "@/hooks/use-api-status";

export function ApiStatusDot() {
  const { data, isPending } = useApiHealth();
  const online = data?.online === true;
  const onlineCount = data?.gateways?.filter((g) => g.online).length ?? 0;

  const label = isPending
    ? "Memeriksa 3 Gateway API..."
    : online
      ? `Gateway Aktif (${data?.activeGateway ?? "Online"})`
      : "Semua Gateway Offline";

  return (
    <div
      role="status"
      aria-live="polite"
      className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-border bg-card/90 px-3.5 py-1.5 font-mono text-xs text-muted-foreground shadow-2xs tabular-nums"
    >
      <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
        {online && !isPending && (
          <span className="animate-pulse-ring absolute inset-0 rounded-full bg-success" />
        )}
        <span
          className={`relative h-2.5 w-2.5 rounded-full ${
            isPending ? "bg-warning" : online ? "bg-success" : "bg-destructive"
          }`}
        />
      </span>
      <span className="font-medium text-foreground">{label}</span>
      {!isPending && (
        <>
          <span aria-hidden="true" className="text-border">
            ·
          </span>
          <span>{onlineCount}/3 Server Siaga</span>
        </>
      )}
    </div>
  );
}

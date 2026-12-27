import { useApiHealth } from "@/hooks/use-api-status";

export function ApiStatusDot() {
  const { data, isPending } = useApiHealth();
  const online = data?.online === true;
  const onlineCount = data?.gateways?.filter((g) => g.online).length ?? 0;

  const label = isPending
    ? "Memeriksa koneksi server"
    : online
      ? "Gateway aktivasi online"
      : "Gateway sedang offline";

  const tagClass = isPending
    ? "ink-tag ink-tag--out"
    : online
      ? "ink-tag ink-tag--in"
      : "ink-tag ink-tag--err";

  return (
    <div role="status" aria-live="polite" className="inline-flex flex-wrap items-center gap-2.5">
      <span className={tagClass}>{label}</span>
      {!isPending && (
        <span className="text-sm text-ink-muted">
          <span className="mono-num font-medium text-ink">{onlineCount}/3</span> node siaga
        </span>
      )}
    </div>
  );
}

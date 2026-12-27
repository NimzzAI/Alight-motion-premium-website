import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { toast } from "sonner";

import { PageHeader } from "@/components/site/PageHeader";
import {
  MiniTestimonialCanvas,
  TestimonialCanvasStudio,
  type CanvasTheme,
} from "@/components/site/TestimonialCanvas";
import { Button } from "@/components/ui/button";
import { buildPageSeo } from "@/config/site";
import {
  getTestimonials,
  simulateLiveTestimonial,
  type TestimonialFeedSnapshot,
  type TestimonialRecord,
} from "@/lib/testimonials.functions";

const description =
  "Live Canvas Testimoni aktivasi Alight Motion Premium secara real-time via Server-Sent Events (SSE) dengan sensor privasi otomatis untuk email, UID, dan Order ID.";

export const Route = createFileRoute("/testimoni")({
  head: () =>
    buildPageSeo({
      title: "Live Testimoni Canvas — Alight Motion Premium Creator",
      description,
      path: "/testimoni",
    }),
  component: TestimoniPage,
});

function formatRelativeTime(iso: string, nowMs: number): string {
  const diffSec = Math.max(0, Math.floor((nowMs - new Date(iso).getTime()) / 1000));
  if (diffSec < 45) return "Baru saja";
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins} menit lalu`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} jam lalu`;
  return `${Math.floor(hours / 24)} hari lalu`;
}

const BOARD_POSITIONS = [
  { x: 24, y: 24, rotate: 0 },
  { x: 468, y: 28, rotate: 0 },
  { x: 912, y: 24, rotate: 0 },
  { x: 40, y: 312, rotate: 0 },
  { x: 484, y: 316, rotate: 0 },
  { x: 928, y: 312, rotate: 0 },
  { x: 24, y: 600, rotate: 0 },
  { x: 468, y: 604, rotate: 0 },
];

function TestimoniPage() {
  const queryClient = useQueryClient();
  const fetchFeed = useServerFn(getTestimonials);
  const triggerSimulate = useServerFn(simulateLiveTestimonial);

  const [viewMode, setViewMode] = useState<"board" | "grid">("board");
  const [boardTheme, setBoardTheme] = useState<CanvasTheme>("alabaster");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [sseConnected, setSseConnected] = useState(false);
  const [justArrivedId, setJustArrivedId] = useState<string | null>(null);
  const [nowMs, setNowMs] = useState(() => Date.now());

  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });

  const feedQuery = useQuery({
    queryKey: ["testimonials-feed"],
    queryFn: () => fetchFeed(),
    refetchInterval: sseConnected ? 30000 : 5000,
    staleTime: 3000,
  });

  useEffect(() => {
    const timer = setInterval(() => setNowMs(Date.now()), 10000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || typeof EventSource === "undefined") return;

    const es = new EventSource("/api/testimonials-stream");
    let arriveTimer: ReturnType<typeof setTimeout> | null = null;

    es.onopen = () => setSseConnected(true);
    es.onerror = () => setSseConnected(false);

    const onInit = (event: MessageEvent) => {
      try {
        const snapshot = JSON.parse(event.data) as TestimonialFeedSnapshot;
        queryClient.setQueryData(["testimonials-feed"], snapshot);
        setSseConnected(true);
      } catch {
        // ignore malformed event
      }
    };

    const onActivation = (event: MessageEvent) => {
      try {
        const payload = JSON.parse(event.data) as {
          record: TestimonialRecord;
          totalCount: number;
          serverTime: string;
        };

        queryClient.setQueryData<TestimonialFeedSnapshot>(["testimonials-feed"], (prev) => {
          const existing = prev?.records ?? [];
          if (existing.some((r) => r.id === payload.record.id)) {
            return prev;
          }
          return {
            records: [payload.record, ...existing].slice(0, 40),
            totalCount: payload.totalCount,
            serverTime: payload.serverTime,
          };
        });

        setSelectedId(payload.record.id);
        setJustArrivedId(payload.record.id);
        setNowMs(Date.now());
        toast.success(`Aktivasi real-time baru: ${payload.record.maskedEmail}`);
        if (arriveTimer) clearTimeout(arriveTimer);
        arriveTimer = setTimeout(() => {
          setJustArrivedId((curr) => (curr === payload.record.id ? null : curr));
        }, 4500);
      } catch {
        // ignore malformed event
      }
    };

    es.addEventListener("init", onInit as EventListener);
    es.addEventListener("activation", onActivation as EventListener);

    return () => {
      if (arriveTimer) clearTimeout(arriveTimer);
      es.removeEventListener("init", onInit as EventListener);
      es.removeEventListener("activation", onActivation as EventListener);
      es.close();
    };
  }, [queryClient]);

  const simulateMutation = useMutation({
    mutationFn: () => triggerSimulate({ data: {} }),
    onSuccess: (newRecord) => {
      if (!sseConnected) {
        void queryClient.invalidateQueries({ queryKey: ["testimonials-feed"] });
        setSelectedId(newRecord.id);
        toast.success(`Aktivasi baru masuk: ${newRecord.maskedEmail}`);
      }
    },
  });

  const records = feedQuery.data?.records ?? [];
  const activeRecord: TestimonialRecord | undefined =
    records.find((r) => r.id === selectedId) ?? records[0];

  function handlePointerDown(e: PointerEvent<HTMLDivElement>) {
    if ((e.target as HTMLElement).closest("button")) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!isDragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setPan({
      x: Math.max(-680, Math.min(320, dragStartRef.current.panX + dx)),
      y: Math.max(-520, Math.min(240, dragStartRef.current.panY + dy)),
    });
  }

  function handlePointerUp(e: PointerEvent<HTMLDivElement>) {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  }

  function resetCanvasViewport() {
    setPan({ x: 0, y: 0 });
    setZoom(1);
  }

  return (
    <section className="container-page pt-10 pb-16 sm:pt-14 sm:pb-24">
      <PageHeader
        title="Canvas Testimoni Aktivasi"
        description="Setiap aktivasi Alight Motion Pro yang berhasil mengalir secara real-time (SSE) dan digambarkan ke kartu HTML5 Canvas HD dengan sensor privasi otomatis."
        actions={
          <>
            <Button
              type="button"
              variant="outline"
              onClick={() => simulateMutation.mutate()}
              disabled={simulateMutation.isPending}
            >
              <i
                className={
                  simulateMutation.isPending
                    ? "fa-solid fa-spinner fa-spin text-xs"
                    : "fa-solid fa-bolt text-xs text-signal"
                }
                aria-hidden="true"
              />
              <span>Uji Stream Real-Time</span>
            </Button>

            <Link to="/aktivasi" className="ink-btn ink-btn--primary">
              Aktivasi Akun Kamu
            </Link>
          </>
        }
      />

      {/* Live SSE Status Bar & Mode Switcher */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5 text-sm">
        <div className="flex flex-wrap items-center gap-3">
          <span className={sseConnected ? "ink-tag ink-tag--in" : "ink-tag ink-tag--out"}>
            {sseConnected ? "SSE real-time terhubung" : "Sinkronisasi otomatis (5 detik)"}
          </span>
          <span className="text-ink-2">
            Total tercatat:{" "}
            <strong className="mono-num font-semibold text-ink">
              {feedQuery.data?.totalCount ?? "0"}
            </strong>{" "}
            aktivasi
          </span>
          <span className="text-ink-muted">Proteksi PII aktif</span>
        </div>

        <div className="inline-flex items-center gap-1 rounded-control border border-rule bg-paper-2 p-1">
          <button
            type="button"
            onClick={() => setViewMode("board")}
            className={`motion-press rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-[120ms] ${
              viewMode === "board"
                ? "bg-ink text-paper"
                : "text-ink-2 hover:text-ink"
            }`}
          >
            Papan Canvas
          </button>
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={`motion-press rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-[120ms] ${
              viewMode === "grid"
                ? "bg-ink text-paper"
                : "text-ink-2 hover:text-ink"
            }`}
          >
            Galeri Kartu
          </button>
        </div>
      </div>

      {/* Interactive Spatial Canvas Board Mode */}
      {viewMode === "board" && (
        <div className="ink-paper mt-6 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule bg-paper-2 px-4 py-3 text-xs">
            <p className="text-ink-2">
              Geser (drag) area kanvas untuk menjelajahi kartu bukti aktivasi, atau klik kartu untuk
              membuka Studio HD.
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1 rounded-control border border-rule bg-paper p-1">
                {(["alabaster", "emerald", "aurora", "blueprint"] as CanvasTheme[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setBoardTheme(t)}
                    className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-semibold capitalize transition-colors duration-[120ms] ${
                      boardTheme === t ? "bg-ink text-paper" : "text-ink-2 hover:text-ink"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="inline-flex items-center gap-1 rounded-control border border-rule bg-paper px-1.5 py-1 text-xs text-ink">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.1).toFixed(2)))}
                  className="icon-hit inline-flex h-9 w-9 items-center justify-center rounded-md text-ink-muted hover:bg-paper-2 hover:text-ink"
                  aria-label="Perkecil kanvas"
                >
                  <i className="fa-solid fa-minus" aria-hidden="true" />
                </button>
                <span className="mono-num px-1.5">{Math.round(zoom * 100)}%</span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.25, +(z + 0.1).toFixed(2)))}
                  className="icon-hit inline-flex h-9 w-9 items-center justify-center rounded-md text-ink-muted hover:bg-paper-2 hover:text-ink"
                  aria-label="Perbesar kanvas"
                >
                  <i className="fa-solid fa-plus" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={resetCanvasViewport}
                className="motion-press min-h-11 rounded-control border border-rule bg-paper px-3.5 py-2 text-xs font-semibold text-ink-2 hover:border-ink-2 hover:text-ink"
              >
                Reset
              </button>
            </div>
          </div>

          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`relative h-[520px] w-full touch-none overflow-hidden bg-paper-2 select-none sm:h-[600px] ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            <div
              className={`origin-top-left ${
                isDragging ? "" : "transition-transform duration-[120ms] ease-[var(--ease-out)]"
              }`}
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
              }}
            >
              {records.slice(0, 8).map((item, idx) => {
                const pos = BOARD_POSITIONS[idx % BOARD_POSITIONS.length]!;
                const isSelected = activeRecord?.id === item.id;
                const isNew = justArrivedId === item.id;
                return (
                  <div
                    key={item.id}
                    style={{
                      transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
                    }}
                    className="absolute top-0 left-0 w-[410px]"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`block w-full rounded-card border p-2 text-left transition-[border-color,background-color] duration-[120ms] ${
                        isNew
                          ? "border-signal bg-signal-soft"
                          : isSelected
                            ? "border-ink bg-paper"
                            : "border-rule bg-paper hover:border-ink-2"
                      }`}
                    >
                      <div className="mb-2 flex items-center justify-between px-1.5 text-xs">
                        <span className="flex items-center gap-2 font-semibold text-ink">
                          <span className="mono-num">{item.maskedEmail}</span>
                          {isNew && <span className="ink-tag ink-tag--in">Baru</span>}
                        </span>
                        <span className="mono-num text-ink-muted">
                          {formatRelativeTime(item.activatedAt, nowMs)}
                        </span>
                      </div>
                      <MiniTestimonialCanvas record={item} theme={boardTheme} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Grid Feed Mode */}
      {viewMode === "grid" && (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {records.map((item) => {
            const isSelected = activeRecord?.id === item.id;
            const isNew = justArrivedId === item.id;
            return (
              <div
                key={item.id}
                className={`ink-well p-4 sm:p-5 ${
                  isNew ? "border-signal" : isSelected ? "border-ink" : ""
                }`}
              >
                <div className="mb-3 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="mono-num font-semibold text-ink">{item.maskedEmail}</span>
                    {isNew && <span className="ink-tag ink-tag--in">Baru masuk</span>}
                  </div>
                  <span className="mono-num text-ink-muted">
                    {formatRelativeTime(item.activatedAt, nowMs)}
                  </span>
                </div>

                <MiniTestimonialCanvas record={item} theme={boardTheme} />

                <div className="mt-3 flex items-center justify-between pt-1 text-xs">
                  <span className="mono-num text-ink-muted">Order: {item.maskedOrderId}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId(item.id);
                      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
                    }}
                    className="ink-link text-xs"
                  >
                    Buka di Studio HD
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* High-Res HTML5 Canvas Inspector & Downloader */}
      {activeRecord && (
        <div className="mt-14 border-t border-ink pt-10">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <div>
              <h2 className="editorial-heading text-ink" style={{ fontSize: "var(--text-section)" }}>
                Pratinjau Sertifikat HD
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-2">
                Kartu sertifikat di samping digambar langsung menggunakan elemen HTML5{" "}
                <code className="rounded bg-paper-2 px-1.5 py-0.5 font-mono text-xs text-ink">
                  &lt;canvas&gt;
                </code>{" "}
                beresolusi 2× Retina dengan sensor privasi otomatis pada email, UID, dan Order GPA.
              </p>

              <dl className="ink-ruled mt-6 text-sm">
                <div className="flex items-center justify-between py-3">
                  <dt className="text-ink-muted">ID Transmisi</dt>
                  <dd className="mono-num font-medium text-ink">#{activeRecord.id}</dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-ink-muted">Email (disensor)</dt>
                  <dd className="mono-num font-medium text-ink">{activeRecord.maskedEmail}</dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-ink-muted">Order ID (disensor)</dt>
                  <dd className="mono-num font-medium text-ink">{activeRecord.maskedOrderId}</dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-ink-muted">UID (disensor)</dt>
                  <dd className="mono-num font-medium text-ink">{activeRecord.maskedUid}</dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-ink-muted">Berlaku hingga</dt>
                  <dd className="mono-num font-medium text-signal">{activeRecord.validUntil}</dd>
                </div>
              </dl>
            </div>

            <div>
              <TestimonialCanvasStudio record={activeRecord} defaultTheme={boardTheme} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

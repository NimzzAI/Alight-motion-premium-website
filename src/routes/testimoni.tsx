import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { toast } from "sonner";

import { Reveal, SectionIndex, SpotlightSurface } from "@/components/site/MotionPrimitives";
import { PageHeader } from "@/components/site/PageHeader";
import { KeyframeDiamondIcon } from "@/components/site/StudioDecor";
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
  { x: 24, y: 24, rotate: -0.6 },
  { x: 470, y: 32, rotate: 0.7 },
  { x: 916, y: 24, rotate: -0.5 },
  { x: 48, y: 315, rotate: 0.5 },
  { x: 492, y: 322, rotate: -0.8 },
  { x: 936, y: 312, rotate: 0.6 },
  { x: 28, y: 605, rotate: -0.4 },
  { x: 478, y: 610, rotate: 0.5 },
];

function TestimoniPage() {
  const queryClient = useQueryClient();
  const fetchFeed = useServerFn(getTestimonials);
  const triggerSimulate = useServerFn(simulateLiveTestimonial);

  const [viewMode, setViewMode] = useState<"board" | "grid">("board");
  const [boardTheme, setBoardTheme] = useState<CanvasTheme>("emerald");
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

  // Live relative clock tick every 10 seconds
  useEffect(() => {
    const timer = setInterval(() => setNowMs(Date.now()), 10000);
    return () => clearInterval(timer);
  }, []);

  // Genuine Real-Time Server-Sent Events (SSE) subscription
  useEffect(() => {
    if (typeof window === "undefined" || typeof EventSource === "undefined") return;

    const es = new EventSource("/api/testimonials-stream");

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
        setTimeout(() => {
          setJustArrivedId((curr) => (curr === payload.record.id ? null : curr));
        }, 4500);
      } catch {
        // ignore malformed event
      }
    };

    es.addEventListener("init", onInit as EventListener);
    es.addEventListener("activation", onActivation as EventListener);

    return () => {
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
    <section className="container-page pt-8 pb-16 sm:pt-12">
      <PageHeader
        index="LIVE CANVAS"
        label="Stream Aktivasi Real-Time"
        detail={sseConnected ? "SSE Live Terhubung" : "Auto-Sync Aktif"}
        title="Canvas Testimoni Aktivasi"
        description="Setiap aktivasi Alight Motion Pro yang berhasil langsung mengalir secara real-time (SSE) dan digambarkan ke kartu HTML5 Canvas HD. Seluruh data sensitif pengguna disensor otomatis demi privasi."
        actions={
          <>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => simulateMutation.mutate()}
              disabled={simulateMutation.isPending}
              className="motion-press gap-2 rounded-xl"
            >
              <i
                className={
                  simulateMutation.isPending
                    ? "fa-solid fa-spinner fa-spin text-xs"
                    : "fa-solid fa-bolt text-xs text-primary"
                }
                aria-hidden="true"
              />
              <span>Uji Stream Real-Time</span>
            </Button>

            <Button asChild size="sm" className="motion-press gap-2 rounded-xl">
              <Link to="/aktivasi">
                <KeyframeDiamondIcon className="h-3.5 w-3.5" />
                <span>Aktivasi Akun Kamu</span>
              </Link>
            </Button>
          </>
        }
      />

      {/* Live SSE Telemetry Bar */}
      <Reveal className="mt-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card px-5 py-3.5 text-xs shadow-soft">
          <div className="flex flex-wrap items-center gap-3 text-muted-foreground">
            <span className="inline-flex items-center gap-2 font-medium text-foreground">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="animate-pulse-ring absolute inset-0 rounded-full bg-success" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-success" />
              </span>
              <span>
                {sseConnected
                  ? "LIVE SSE Real-Time Terhubung"
                  : "Sinkronisasi Otomatis Aktif (5 dtk)"}
              </span>
            </span>
            <span aria-hidden="true" className="text-border">
              ·
            </span>
            <span className="font-mono text-primary tabular-nums">
              Total Tercatat: {feedQuery.data?.totalCount ?? "—"} Aktivasi
            </span>
            <span aria-hidden="true" className="text-border">
              ·
            </span>
            <span>Proteksi PII Otomatis</span>
          </div>

          {/* View Mode Switcher */}
          <div className="flex items-center gap-1 rounded-xl border border-border bg-surface p-1">
            <button
              type="button"
              onClick={() => setViewMode("board")}
              className={`motion-press inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                viewMode === "board"
                  ? "bg-primary text-primary-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <i className="fa-solid fa-vector-square text-[11px]" aria-hidden="true" />
              <span>Papan Canvas</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`motion-press inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                viewMode === "grid"
                  ? "bg-primary text-primary-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <i className="fa-solid fa-table-cells-large text-[11px]" aria-hidden="true" />
              <span>Galeri Kartu</span>
            </button>
          </div>
        </div>
      </Reveal>

      {/* Interactive Spatial Canvas Board Mode */}
      {viewMode === "board" && (
        <Reveal className="mt-6">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lift">
            {/* Canvas Board Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface/75 px-4 py-3 text-xs">
              <div className="flex items-center gap-2 text-muted-foreground">
                <i className="fa-solid fa-hand-pointer text-primary" aria-hidden="true" />
                <span>
                  Geser (drag) area kanvas untuk menjelajahi kartu bukti aktivasi, atau klik kartu
                  untuk memperbesar di Studio HD.
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 rounded-xl border border-border bg-card p-1">
                  {(["emerald", "aurora", "blueprint", "alabaster"] as CanvasTheme[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setBoardTheme(t)}
                      className={`rounded-lg px-2 py-0.5 text-[11px] font-medium capitalize transition-colors ${
                        boardTheme === t
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1 rounded-xl border border-border bg-card px-2 py-1 font-mono text-[11px] text-foreground tabular-nums">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.1).toFixed(2)))}
                    className="px-1.5 text-muted-foreground hover:text-foreground"
                    aria-label="Perkecil kanvas"
                  >
                    <i className="fa-solid fa-minus" aria-hidden="true" />
                  </button>
                  <span className="px-1">{Math.round(zoom * 100)}%</span>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(1.25, +(z + 0.1).toFixed(2)))}
                    className="px-1.5 text-muted-foreground hover:text-foreground"
                    aria-label="Perbesar kanvas"
                  >
                    <i className="fa-solid fa-plus" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={resetCanvasViewport}
                  className="motion-press rounded-xl border border-border bg-card px-2.5 py-1 text-[11px] font-medium text-muted-foreground hover:text-foreground"
                >
                  <i className="fa-solid fa-compress mr-1" aria-hidden="true" />
                  Reset
                </button>
              </div>
            </div>

            {/* Draggable Spatial Viewport */}
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`bg-studio-grid relative h-[520px] w-full overflow-hidden select-none sm:h-[600px] ${
                isDragging ? "cursor-grabbing" : "cursor-grab"
              }`}
            >
              <div
                className="origin-top-left transition-transform duration-75 ease-out"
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
                        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${pos.rotate}deg)`,
                      }}
                      className="absolute top-0 left-0 w-[410px] transition-transform duration-300 ease-out hover:z-20 hover:scale-[1.03]"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className={`block w-full rounded-2xl p-1.5 text-left transition-all ${
                          isNew
                            ? "animate-fade-up ring-2 ring-success bg-success/15 shadow-lift"
                            : isSelected
                              ? "ring-2 ring-primary bg-primary/12 shadow-lift"
                              : "hover:ring-1 hover:ring-primary/50"
                        }`}
                      >
                        <div className="mb-1.5 flex items-center justify-between px-2 font-mono text-[11px] text-muted-foreground tabular-nums">
                          <span className="flex items-center gap-1.5 font-semibold text-foreground">
                            <i
                              className="fa-solid fa-circle-check text-success"
                              aria-hidden="true"
                            />
                            <span>{item.maskedEmail}</span>
                            {isNew && (
                              <span className="rounded bg-success/20 px-1.5 py-0.5 text-[9px] text-success">
                                LIVE
                              </span>
                            )}
                          </span>
                          <span>{formatRelativeTime(item.activatedAt, nowMs)}</span>
                        </div>
                        <MiniTestimonialCanvas record={item} theme={boardTheme} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      )}

      {/* Grid Feed Mode */}
      {viewMode === "grid" && (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {records.map((item, idx) => {
            const isSelected = activeRecord?.id === item.id;
            const isNew = justArrivedId === item.id;
            return (
              <Reveal key={item.id} delay={Math.min(idx * 55, 330)}>
                <SpotlightSurface
                  className={`p-4 sm:p-5 ${
                    isNew ? "border-success ring-1 ring-success/40" : isSelected ? "border-primary" : ""
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <i className="fa-solid fa-circle-check text-success" aria-hidden="true" />
                      <span className="font-mono font-semibold text-foreground">
                        {item.maskedEmail}
                      </span>
                      {isNew && (
                        <span className="rounded-full bg-success/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-success">
                          BARU MASUK
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-muted-foreground tabular-nums">
                      {formatRelativeTime(item.activatedAt, nowMs)}
                    </span>
                  </div>

                  <MiniTestimonialCanvas record={item} theme={boardTheme} />

                  <div className="mt-3 flex items-center justify-between pt-1 text-xs text-muted-foreground">
                    <span className="font-mono tabular-nums">Order: {item.maskedOrderId}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedId(item.id);
                        window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
                      }}
                      className="font-medium text-primary hover:underline"
                    >
                      Buka di Studio HD
                    </button>
                  </div>
                </SpotlightSurface>
              </Reveal>
            );
          })}
        </div>
      )}

      {/* High-Res HTML5 Canvas Inspector & Downloader */}
      {activeRecord && (
        <Reveal className="mt-12">
          <div className="grid items-start gap-8 border-t border-border pt-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionIndex index="STUDIO CANVAS" label="Inspektur & Unduh Kartu Bukti" />
              <h2 className="mt-3 text-2xl font-semibold">Pratinjau Sertifikat HD</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                Kartu sertifikat di samping digambar langsung menggunakan elemen HTML5{" "}
                <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-primary">
                  &lt;canvas&gt;
                </code>{" "}
                beresolusi 2× Retina dengan sensor privasi otomatis pada email, UID, dan Order GPA.
              </p>

              <dl className="mt-6 space-y-3 rounded-2xl border border-border bg-card p-5 text-xs">
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">ID Transmisi</dt>
                  <dd className="font-mono font-semibold text-foreground tabular-nums">
                    #{activeRecord.id}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Email (Disensor)</dt>
                  <dd className="font-mono font-semibold text-foreground">
                    {activeRecord.maskedEmail}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Order ID (Disensor)</dt>
                  <dd className="font-mono font-semibold text-foreground tabular-nums">
                    {activeRecord.maskedOrderId}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">UID (Disensor)</dt>
                  <dd className="font-mono font-semibold text-foreground tabular-nums">
                    {activeRecord.maskedUid}
                  </dd>
                </div>
                <div className="flex items-center justify-between border-t border-border pt-3">
                  <dt className="text-muted-foreground">Berlaku Hingga</dt>
                  <dd className="font-mono font-semibold text-success tabular-nums">
                    {activeRecord.validUntil}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-8">
              <TestimonialCanvasStudio record={activeRecord} defaultTheme={boardTheme} />
            </div>
          </div>
        </Reveal>
      )}
    </section>
  );
}

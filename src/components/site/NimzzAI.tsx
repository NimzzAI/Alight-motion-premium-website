import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { NimzzAiMarkdown } from "@/components/site/ai/NimzzAiMarkdown";
import { Button } from "@/components/ui/button";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  ts?: string | undefined;
};

const STORAGE_KEY = "nimzz_ai_chat_history";

function nowClock(): string {
  return new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

const INITIAL_MESSAGE: ChatMessage = {
  role: "assistant",
  content:
    "Halo! Saya **Nimzz AI**, asisten panduan aktivasi Alight Motion Pro.\n\nKalau kamu bingung setelah kirim Magic Link — misalnya mencari email di folder **Spam** atau cara **Salin URL** — tanyakan langsung di sini ya!",
};

const SUGGESTIONS = [
  {
    icon: "fa-solid fa-envelope-open-text",
    label: "Abis kirim link, terus ngapain?",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    label: "Emailnya nggak ketemu di Inbox/Spam",
  },
  {
    icon: "fa-regular fa-clock",
    label: "Link-nya expired atau error",
  },
  {
    icon: "fa-solid fa-crown",
    label: "Cara cek Pro setelah aktivasi berhasil",
  },
] as const;

const QUICK_ROUTES = [
  { to: "/aktivasi", label: "Aktivasi", icon: "fa-solid fa-key" },
  { to: "/panduan", label: "Panduan", icon: "fa-solid fa-book-open" },
  { to: "/troubleshooting", label: "Error", icon: "fa-solid fa-screwdriver-wrench" },
  { to: "/faq", label: "FAQ", icon: "fa-solid fa-circle-question" },
] as const;

function AiCoreEmblem({ spinning = false, className = "h-8 w-8" }: { spinning?: boolean; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="16" fill="var(--primary)" fillOpacity="0.12" />
      <circle
        cx="18"
        cy="18"
        r="13.5"
        stroke="var(--primary)"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        strokeDasharray="4 4"
        className={spinning ? "animate-orbit-slow origin-center" : ""}
      />
      <g transform="translate(18 18) rotate(45)">
        <rect
          x="-5.5"
          y="-5.5"
          width="11"
          height="11"
          rx="2"
          fill="var(--card)"
          stroke="var(--primary)"
          strokeWidth="1.6"
        />
        <rect x="-2.2" y="-2.2" width="4.4" height="4.4" rx="0.8" fill="var(--primary)" />
      </g>
    </svg>
  );
}

function TypingWaveform() {
  const delays = [0, 120, 240, 360, 480];
  return (
    <div className="inline-flex items-center gap-2.5 py-1">
      <div className="flex h-4 items-center gap-1" aria-hidden="true">
        {delays.map((delay) => (
          <span
            key={delay}
            className="animate-wave-bar h-3.5 w-[3px] origin-center rounded-full bg-primary"
            style={{ animationDelay: `${delay}ms` }}
          />
        ))}
      </div>
      <span className="font-mono text-[11px] text-muted-foreground">
        Nimzz AI sedang menyusun panduan...
      </span>
    </div>
  );
}

export function NimzzAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setMessages(parsed as ChatMessage[]);
      }
    } catch {
      // ignore corrupt storage
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 140);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      clearTimeout(focusTimer);
    };
  }, [isOpen]);

  useEffect(() => {
    if (messages.length > 1 || messages[0]?.content !== INITIAL_MESSAGE.content) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
      } catch {
        // ignore storage quota errors
      }
    }
  }, [messages]);

  useEffect(() => {
    if (!isOpen) return;
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, streamingText, isOpen]);

  function stopStreaming() {
    abortRef.current?.abort();
    abortRef.current = null;
  }

  async function sendMessage(text: string) {
    const content = text.trim();
    if (!content || isLoading) return;

    const userMsg: ChatMessage = { role: "user", content, ts: nowClock() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);
    setStreamingText("");

    const controller = new AbortController();
    abortRef.current = controller;
    let full = "";

    try {
      const response = await fetch("/api/nimzz-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.slice(-10).map((m) => ({ role: m.role, content: m.content })),
        }),
        signal: controller.signal,
      });

      if (!response.ok || !response.body) {
        throw new Error("Request failed");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        full += chunk;
        setStreamingText(full);
      }

      const finalContent = full.trim();
      if (finalContent) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: finalContent, ts: nowClock() },
        ]);
      }
    } catch (err) {
      if ((err as Error)?.name === "AbortError") {
        if (full.trim()) {
          setMessages((prev) => [
            ...prev,
            { role: "assistant", content: `${full.trim()}\n\n_(Dihentikan)_`, ts: nowClock() },
          ]);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "Koneksi asisten sedang mengalami gangguan sementara. Silakan coba sesaat lagi atau cek halaman [Panduan](/panduan).",
            ts: nowClock(),
          },
        ]);
      }
    } finally {
      abortRef.current = null;
      setIsLoading(false);
      setStreamingText("");
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void sendMessage(input);
  }

  function handleReset() {
    stopStreaming();
    setMessages([INITIAL_MESSAGE]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    toast.success("Riwayat chat dibersihkan.");
  }

  async function copyMessage(content: string) {
    try {
      await navigator.clipboard.writeText(content);
      toast.success("Jawaban disalin ke clipboard.");
    } catch {
      toast.error("Gagal menyalin pesan.");
    }
  }

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/45 backdrop-blur-xs transition-opacity"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className="fixed right-4 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-50 flex flex-col items-end gap-3 lg:bottom-5">
        {isOpen && (
          <div
            role="dialog"
            aria-label="Asisten Panduan Nimzz AI"
            onClick={(e) => e.stopPropagation()}
            className={`animate-step-enter flex flex-col overflow-hidden rounded-2xl border border-primary/30 bg-card shadow-lift transition-[width,height] duration-300 ${
              expanded
                ? "h-[78vh] max-h-[680px] w-[94vw] sm:w-[500px]"
                : "h-[70vh] max-h-[570px] w-[94vw] sm:w-[400px]"
            }`}
          >
            {/* Rich SVG-Decorated Studio Header */}
            <div className="relative overflow-hidden border-b border-border bg-surface px-4 py-3.5">
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                viewBox="0 0 420 72"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0 58 C 110 46, 190 12, 300 26 C 350 32, 385 52, 420 18"
                  stroke="var(--primary)"
                  strokeWidth="1.5"
                />
                <path
                  d="M0 66 C 140 52, 230 22, 420 42"
                  stroke="var(--cyan-signal)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
              </svg>

              <div className="relative z-10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <AiCoreEmblem spinning={isLoading} className="h-9 w-9 shrink-0" />
                  <div>
                    <h4 className="flex items-center gap-2 font-display text-sm font-semibold leading-none text-foreground">
                      <span>Nimzz AI</span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-primary/35 bg-primary/15 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-primary">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                        {isLoading ? "MENGETIK" : "ONLINE"}
                      </span>
                    </h4>
                    <p className="mt-1 font-mono text-[10.5px] text-muted-foreground">
                      Copilot Panduan Aktivasi Real-Time
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setExpanded((v) => !v)}
                    aria-label={expanded ? "Perkecil jendela chat" : "Perluas jendela chat"}
                    title={expanded ? "Ukuran Standar" : "Perluas Chat"}
                    className="motion-press hidden rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground sm:inline-flex"
                  >
                    <i
                      className={`fa-solid ${expanded ? "fa-compress" : "fa-expand"} text-xs`}
                      aria-hidden="true"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Bersihkan riwayat percakapan"
                    title="Bersihkan riwayat percakapan"
                    className="motion-press rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    <i className="fa-regular fa-trash-can text-xs" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Tutup jendela bantuan"
                    className="motion-press rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    <i className="fa-solid fa-xmark text-sm" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Quick Jump Navigation Chips */}
              <div className="relative z-10 mt-3 flex items-center gap-1.5 overflow-x-auto pb-0.5">
                {QUICK_ROUTES.map((r) => (
                  <Link
                    key={r.to}
                    to={r.to}
                    onClick={() => setIsOpen(false)}
                    className="motion-press inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-card/90 px-2.5 py-1 text-[11px] font-medium text-muted-foreground hover:border-primary/40 hover:text-primary"
                  >
                    <i className={`${r.icon} text-[10px] text-primary`} aria-hidden="true" />
                    <span>{r.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Messages Viewport */}
            <div ref={scrollRef} className="bg-studio-dots flex-1 space-y-4 overflow-y-auto px-4 py-4">
              {messages.map((msg, idx) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={idx}
                    className={`animate-fade-up flex items-end gap-2 ${
                      isUser ? "justify-end" : "justify-start"
                    }`}
                  >
                    {!isUser && <AiCoreEmblem className="mb-1 h-7 w-7 shrink-0" />}

                    <div
                      className={`group relative max-w-[84%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed shadow-2xs ${
                        isUser
                          ? "rounded-br-sm bg-primary font-medium text-primary-foreground"
                          : "rounded-bl-sm border border-border bg-card text-foreground"
                      }`}
                    >
                      <NimzzAiMarkdown
                        content={msg.content}
                        isUser={isUser}
                        onNavigate={() => setIsOpen(false)}
                      />

                      <div
                        className={`mt-1.5 flex items-center justify-between gap-3 text-[10px] ${
                          isUser ? "text-primary-foreground/75" : "text-muted-foreground"
                        }`}
                      >
                        <span className="font-mono tabular-nums">{msg.ts ?? "Siaga"}</span>
                        {!isUser && idx > 0 && (
                          <button
                            type="button"
                            onClick={() => void copyMessage(msg.content)}
                            className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-muted-foreground transition-colors hover:bg-surface hover:text-primary"
                            aria-label="Salin jawaban"
                          >
                            <i className="fa-regular fa-copy text-[10px]" aria-hidden="true" />
                            <span>Salin</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex items-end gap-2 justify-start">
                  <AiCoreEmblem spinning className="mb-1 h-7 w-7 shrink-0" />
                  <div className="max-w-[84%] rounded-2xl rounded-bl-sm border border-primary/30 bg-card px-3.5 py-2.5 text-[13.5px] leading-relaxed text-foreground shadow-2xs">
                    {streamingText ? (
                      <div>
                        <NimzzAiMarkdown
                          content={streamingText}
                          onNavigate={() => setIsOpen(false)}
                        />
                        <span
                          className="ml-1 inline-block h-3.5 w-1.5 animate-pulse rounded-xs bg-primary align-middle"
                          aria-hidden="true"
                        />
                      </div>
                    ) : (
                      <TypingWaveform />
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Guided Prompt Chips (shown when chat is fresh) */}
            {messages.length <= 1 && !isLoading && (
              <div className="border-t border-border bg-surface/80 px-3.5 py-3">
                <p className="mb-2 font-mono text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                  Pertanyaan Cepat
                </p>
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => void sendMessage(s.label)}
                      className="motion-press flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-left text-xs font-medium text-foreground transition-colors hover:border-primary/45 hover:bg-primary/8"
                    >
                      <i className={`${s.icon} shrink-0 text-[11px] text-primary`} aria-hidden="true" />
                      <span className="line-clamp-1">{s.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Composer Bar */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-border bg-card p-3"
            >
              <input
                ref={inputRef}
                type="text"
                aria-label="Tulis pertanyaan untuk Nimzz AI"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={isLoading ? "Sedang menjawab..." : "Tanya apa saja soal aktivasi..."}
                disabled={isLoading}
                maxLength={1000}
                className="h-10 flex-1 rounded-xl border border-input bg-surface/75 px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none"
              />
              {isLoading ? (
                <Button
                  type="button"
                  size="icon"
                  variant="destructive"
                  onClick={stopStreaming}
                  className="motion-press h-10 w-10 shrink-0 rounded-xl"
                  aria-label="Hentikan jawaban"
                  title="Hentikan jawaban"
                >
                  <i className="fa-solid fa-stop text-xs" aria-hidden="true" />
                </Button>
              ) : (
                <Button
                  type="submit"
                  size="icon"
                  className="motion-press h-10 w-10 shrink-0 rounded-xl"
                  disabled={!input.trim()}
                  aria-label="Kirim pesan"
                >
                  <i className="fa-solid fa-paper-plane text-xs" aria-hidden="true" />
                </Button>
              )}
            </form>
          </div>
        )}

        {/* Upgraded Floating Studio AI Launcher */}
        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Tutup asisten Nimzz AI" : "Buka asisten Nimzz AI"}
          className="motion-press group relative flex h-12 items-center gap-2.5 overflow-hidden rounded-2xl border border-primary/45 bg-card px-4 text-xs font-semibold text-foreground shadow-lift hover:border-primary"
        >
          <span
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary/15 via-transparent to-cyan-signal/12 opacity-80 transition-opacity group-hover:opacity-100"
            aria-hidden="true"
          />
          <span className="relative flex h-6 w-6 items-center justify-center">
            {!isOpen && (
              <span className="animate-pulse-ring absolute inset-0 rounded-full bg-primary/50" />
            )}
            <i
              className={`fa-solid ${isOpen ? "fa-xmark" : "fa-sparkles"} relative text-sm text-primary`}
              aria-hidden="true"
            />
          </span>
          <span className="relative">{isOpen ? "Tutup Bantuan" : "Nimzz AI"}</span>
          {!isOpen && (
            <span className="relative rounded-md bg-primary px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-primary-foreground">
              LIVE
            </span>
          )}
        </button>
      </div>
    </>
  );
}

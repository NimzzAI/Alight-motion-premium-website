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
    "Halo! Saya **Nimzz AI**, asisten panduan aktivasi Alight Motion Pro.\n\nKalau kamu bingung setelah kirim Magic Link, misalnya mencari email di folder **Spam** atau cara **Salin URL**, tanyakan langsung di sini.",
};

const SUGGESTIONS = [
  { label: "Abis kirim link, terus ngapain?" },
  { label: "Emailnya nggak ketemu di Inbox/Spam" },
  { label: "Link-nya expired atau error" },
  { label: "Cara cek Pro setelah aktivasi berhasil" },
] as const;

const QUICK_ROUTES = [
  { to: "/aktivasi", label: "Aktivasi" },
  { to: "/panduan", label: "Panduan" },
  { to: "/troubleshooting", label: "Error" },
  { to: "/faq", label: "FAQ" },
] as const;

function TypingWaveform() {
  const delays = [0, 120, 240, 360];
  return (
    <div className="inline-flex items-center gap-2.5 py-1">
      <div className="flex h-4 items-center gap-1" aria-hidden="true">
        {delays.map((delay) => (
          <span
            key={delay}
            className="animate-wave-bar h-3.5 w-[2px] origin-center rounded-full bg-signal"
            style={{ animationDelay: `${delay}ms` }}
          />
        ))}
      </div>
      <span className="text-xs text-ink-muted">Nimzz AI sedang menyusun panduan…</span>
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
  const dialogRef = useRef<HTMLDivElement>(null);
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
      if (e.key === "Escape") {
        setIsOpen(false);
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0]!;
        const last = focusables[focusables.length - 1]!;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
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
          className="fixed inset-0 z-[var(--z-modal)] bg-[var(--color-scrim)]"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      <div
        className={`fixed right-4 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] flex flex-col items-end gap-3 lg:bottom-5 ${
          isOpen ? "z-[var(--z-modal)]" : "z-[var(--z-sticky)]"
        }`}
      >
        {isOpen && (
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Asisten Panduan Nimzz AI"
            onClick={(e) => e.stopPropagation()}
            className={`animate-step-enter ink-float flex flex-col overflow-hidden rounded-xl border border-rule bg-paper ${
              expanded
                ? "h-[78dvh] max-h-[680px] w-[min(94vw,500px)]"
                : "h-[70dvh] max-h-[570px] w-[min(94vw,400px)]"
            }`}
          >
            <div className="border-b border-ink bg-paper-2 px-4 py-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div>
                    <h2 className="flex items-center gap-2 font-display text-base font-bold text-ink">
                      <span>Nimzz AI</span>
                      <span className="ink-tag ink-tag--in">
                        {isLoading ? "Mengetik" : "Online"}
                      </span>
                    </h2>
                    <p className="mt-0.5 text-xs text-ink-muted">Asisten panduan aktivasi</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setExpanded((v) => !v)}
                    aria-label={expanded ? "Perkecil jendela chat" : "Perluas jendela chat"}
                    title={expanded ? "Ukuran standar" : "Perluas chat"}
                    className="motion-press icon-hit hidden h-10 w-10 items-center justify-center rounded-control text-ink-muted hover:bg-paper-3 hover:text-ink sm:inline-flex"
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
                    className="motion-press icon-hit inline-flex h-10 w-10 items-center justify-center rounded-control text-ink-muted hover:bg-paper-3 hover:text-ink"
                  >
                    <i className="fa-regular fa-trash-can text-xs" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Tutup jendela bantuan"
                    className="motion-press icon-hit inline-flex h-10 w-10 items-center justify-center rounded-control text-ink-muted hover:bg-paper-3 hover:text-ink"
                  >
                    <i className="fa-solid fa-xmark text-sm" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-0.5">
                {QUICK_ROUTES.map((r) => (
                  <Link
                    key={r.to}
                    to={r.to}
                    onClick={() => setIsOpen(false)}
                    className="motion-press inline-flex min-h-9 shrink-0 items-center rounded-control border border-rule bg-paper px-3 py-1.5 text-xs font-semibold text-ink-2 no-underline hover:border-ink-2 hover:text-ink"
                  >
                    {r.label}
                  </Link>
                ))}
              </div>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto bg-paper px-4 py-4">
              {messages.map((msg, idx) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={idx}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-control px-3.5 py-2.5 text-sm leading-relaxed ${
                        isUser
                          ? "bg-ink text-paper"
                          : "border border-rule bg-paper-2 text-ink"
                      }`}
                    >
                      <NimzzAiMarkdown
                        content={msg.content}
                        isUser={isUser}
                        onNavigate={() => setIsOpen(false)}
                      />

                      <div
                        className={`mt-1.5 flex items-center justify-between gap-3 text-xs ${
                          isUser ? "text-paper/75" : "text-ink-muted"
                        }`}
                      >
                        <span className="mono-num">{msg.ts ?? "Siaga"}</span>
                        {!isUser && idx > 0 && (
                          <button
                            type="button"
                            onClick={() => void copyMessage(msg.content)}
                            className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-ink-muted transition-colors duration-[120ms] hover:text-signal"
                            aria-label="Salin jawaban"
                          >
                            <i className="fa-regular fa-copy text-xs" aria-hidden="true" />
                            <span>Salin</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="max-w-[88%] rounded-control border border-rule bg-paper-2 px-3.5 py-2.5 text-sm leading-relaxed text-ink">
                    {streamingText ? (
                      <NimzzAiMarkdown
                        content={streamingText}
                        onNavigate={() => setIsOpen(false)}
                      />
                    ) : (
                      <TypingWaveform />
                    )}
                  </div>
                </div>
              )}
            </div>

            {messages.length <= 1 && !isLoading && (
              <div className="border-t border-rule bg-paper-2 px-3.5 py-3">
                <p className="mb-2 text-xs font-semibold text-ink-muted">Pertanyaan cepat</p>
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => void sendMessage(s.label)}
                      className="motion-press rounded-control border border-rule bg-paper px-3 py-2 text-left text-xs font-semibold text-ink transition-colors duration-[120ms] hover:border-ink-2"
                    >
                      <span className="line-clamp-1">{s.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-rule bg-paper p-3"
            >
              <input
                ref={inputRef}
                type="text"
                aria-label="Tulis pertanyaan untuk Nimzz AI"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={isLoading ? "Sedang menjawab…" : "Tanya soal aktivasi…"}
                disabled={isLoading}
                maxLength={1000}
                className="min-h-11 flex-1 rounded-control border border-ink-muted bg-paper px-3.5 text-base text-ink outline-2 outline-transparent -outline-offset-[3px] placeholder:text-ink-muted focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-55 sm:text-sm"
              />
              {isLoading ? (
                <Button
                  type="button"
                  size="icon"
                  variant="destructive"
                  onClick={stopStreaming}
                  className="h-11 w-11 shrink-0"
                  aria-label="Hentikan jawaban"
                  title="Hentikan jawaban"
                >
                  <i className="fa-solid fa-stop text-xs" aria-hidden="true" />
                </Button>
              ) : (
                <Button
                  type="submit"
                  size="icon"
                  className="h-11 w-11 shrink-0"
                  disabled={!input.trim()}
                  aria-label="Kirim pesan"
                >
                  <i className="fa-solid fa-paper-plane text-xs" aria-hidden="true" />
                </Button>
              )}
            </form>
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Tutup asisten Nimzz AI" : "Buka asisten Nimzz AI"}
          className="motion-press ink-float inline-flex min-h-12 items-center gap-2.5 rounded-control border border-ink bg-ink px-4 text-sm font-semibold text-paper hover:bg-ink-2"
        >
          <i
            className={`fa-solid ${isOpen ? "fa-xmark" : "fa-comment-dots"} text-sm`}
            aria-hidden="true"
          />
          <span>{isOpen ? "Tutup Bantuan" : "Nimzz AI"}</span>
        </button>
      </div>
    </>
  );
}

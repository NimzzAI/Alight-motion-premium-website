import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import {
  ACTIVATION_STORAGE_KEY,
  CountdownBanner,
  LINK_LIFETIME_SECONDS,
  Notice,
  STEP_META,
  type Step,
} from "@/components/site/activation/ActivationHelpers";
import { ActivationStepper } from "@/components/site/activation/ActivationStepper";
import { ActivationSuccessCard } from "@/components/site/activation/ActivationSuccessCard";
import { SignalPipeline, SpotlightSurface } from "@/components/site/MotionPrimitives";
import { CornerBrackets } from "@/components/site/StudioDecor";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useApiInfo } from "@/hooks/use-api-status";
import { sendMagicLink, verifyMagicLink, type ActionResult } from "@/lib/am-api.functions";

type PersistedState = {
  step: Step;
  email: string;
  magicLink: string;
  orderId?: string | undefined;
  linkSentAt: number | null;
  sendResult: ActionResult | null;
  verifyResult: ActionResult | null;
};

const QUICK_DOMAINS = ["@gmail.com", "@outlook.com", "@yahoo.com"] as const;

function loadPersistedState(): Partial<PersistedState> | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(ACTIVATION_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Partial<PersistedState>;
  } catch {
    return null;
  }
}

function savePersistedState(state: PersistedState) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(ACTIVATION_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota / privacy-mode errors
  }
}

function clearPersistedState() {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(ACTIVATION_STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function ActivationFlow() {
  const [step, setStep] = useState<Step>(1);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [email, setEmail] = useState("");
  const [magicLink, setMagicLink] = useState("");
  const [orderId, setOrderId] = useState<string | undefined>(undefined);
  const [sendResult, setSendResult] = useState<ActionResult | null>(null);
  const [verifyResult, setVerifyResult] = useState<ActionResult | null>(null);
  const [linkSentAt, setLinkSentAt] = useState<number | null>(null);
  const [nowTick, setNowTick] = useState(() => Date.now());
  const [hydrated, setHydrated] = useState(false);

  const info = useApiInfo();
  const send = useServerFn(sendMagicLink);
  const verify = useServerFn(verifyMagicLink);

  const elapsedSeconds = linkSentAt === null ? 0 : Math.floor((nowTick - linkSentAt) / 1000);
  const secondsLeft = Math.max(LINK_LIFETIME_SECONDS - elapsedSeconds, 0);
  const linkExpired = linkSentAt !== null && secondsLeft === 0;

  function goToStep(next: Step) {
    setDirection(next >= step ? "forward" : "back");
    setStep(next);
  }

  useEffect(() => {
    const persisted = loadPersistedState();
    if (persisted) {
      if (persisted.step) setStep(persisted.step);
      if (persisted.email) setEmail(persisted.email);
      if (persisted.magicLink) setMagicLink(persisted.magicLink);
      if (persisted.orderId) setOrderId(persisted.orderId);
      if (persisted.linkSentAt) setLinkSentAt(persisted.linkSentAt);
      if (persisted.sendResult) setSendResult(persisted.sendResult);
      if (persisted.verifyResult) setVerifyResult(persisted.verifyResult);
      if (persisted.linkSentAt) setNowTick(Date.now());
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (linkSentAt === null || linkExpired) return;
    const interval = setInterval(() => setNowTick(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [linkSentAt, linkExpired]);

  useEffect(() => {
    if (!hydrated) return;
    if (verifyResult?.ok) {
      clearPersistedState();
      return;
    }
    savePersistedState({ step, email, magicLink, orderId, linkSentAt, sendResult, verifyResult });
  }, [hydrated, step, email, magicLink, orderId, linkSentAt, sendResult, verifyResult]);

  const sendMutation = useMutation({
    mutationFn: (value: string) => send({ data: { email: value } }),
    onSuccess: (result) => {
      setSendResult(result);
      if (result.ok) {
        if (result.data?.orderId) setOrderId(result.data.orderId);
        setLinkSentAt(Date.now());
        setNowTick(Date.now());
        toast.success(
          result.providerLabel
            ? `Magic Link terkirim via ${result.providerLabel}.`
            : "Magic Link berhasil dikirim.",
        );
        goToStep(3);
      }
    },
    onError: () =>
      setSendResult({
        ok: false,
        message: "Permintaan gagal dikirim. Periksa koneksi internet kamu lalu coba lagi.",
      }),
  });

  const verifyMutation = useMutation({
    mutationFn: (values: { email: string; magicLink: string; orderId?: string | undefined }) =>
      verify({ data: values }),
    onSuccess: (result) => setVerifyResult(result),
    onError: () =>
      setVerifyResult({
        ok: false,
        message: "Permintaan gagal dikirim. Periksa koneksi internet kamu lalu coba lagi.",
      }),
  });

  function restartFlow() {
    goToStep(1);
    setMagicLink("");
    setOrderId(undefined);
    setSendResult(null);
    setVerifyResult(null);
    setLinkSentAt(null);
    clearPersistedState();
  }

  async function handlePasteMagicLink() {
    try {
      const text = await navigator.clipboard.readText();
      if (text && text.trim()) {
        setMagicLink(text.trim());
        toast.success("Magic link berhasil ditempel.");
      } else {
        toast.error("Clipboard masih kosong.");
      }
    } catch {
      toast.error("Izin clipboard ditolak browser. Silakan tahan kolom lalu pilih Tempel manual.");
    }
  }

  const trimmedEmail = email.trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail);
  const showDomainChips = trimmedEmail.length > 0 && !trimmedEmail.includes("@");
  const trimmedLink = magicLink.trim();
  const linkLooksLikeUrl = /^https?:\/\/\S{8,}$/i.test(trimmedLink);

  if (verifyResult?.ok) {
    return (
      <ActivationSuccessCard
        result={verifyResult}
        fallbackBenefits={info.data?.benefits}
        onReset={restartFlow}
      />
    );
  }

  return (
    <div
      className={`space-y-6 transition-opacity duration-300 ${hydrated ? "opacity-100" : "opacity-0"}`}
    >
      <ActivationStepper step={step} onSelectStep={goToStep} />

      <SpotlightSurface
        key={step}
        className={`relative ${
          direction === "forward" ? "animate-step-enter" : "animate-step-back"
        } p-6 sm:p-8`}
        interactive={false}
      >
        <CornerBrackets className="text-primary/20" />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
          <div>
            <p className="font-mono text-xs font-semibold text-primary tabular-nums">
              STEP 0{step}
            </p>
            <h2 className="mt-1 text-xl font-semibold text-foreground sm:text-2xl">
              {STEP_META[step].title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {sendResult?.providerLabel && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                <span>{sendResult.providerLabel}</span>
              </span>
            )}
            {emailValid && (
              <span className="rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-foreground tabular-nums">
                <i className="fa-regular fa-envelope mr-1.5 text-primary" aria-hidden="true" />
                {trimmedEmail}
              </span>
            )}
          </div>
        </div>

        {step === 1 && (
          <div className="relative z-10 mt-6 space-y-5">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Masukkan email aktif yang ingin kamu aktifkan status Alight Motion Pro-nya.
            </p>

            <div className="space-y-2.5">
              <Label htmlFor="email-step1">Alamat Email</Label>
              <div className="relative">
                <i
                  className="fa-regular fa-envelope pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-xs text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  id="email-step1"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="nama@gmail.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && emailValid) {
                      event.preventDefault();
                      goToStep(2);
                    }
                  }}
                  className="h-11 rounded-xl pl-9"
                />
              </div>

              {showDomainChips && (
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  <span className="font-mono text-[11px] text-muted-foreground">Isi cepat:</span>
                  {QUICK_DOMAINS.map((domain) => (
                    <button
                      key={domain}
                      type="button"
                      onClick={() => setEmail(`${trimmedEmail}${domain}`)}
                      className="motion-press rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-foreground hover:border-primary/45 hover:text-primary"
                    >
                      {domain}
                    </button>
                  ))}
                </div>
              )}

              {!emailValid && email.length > 0 && (
                <p className="flex items-center gap-1.5 text-xs text-destructive">
                  <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                  <span>Format email belum benar. Contoh yang benar: nama@gmail.com</span>
                </p>
              )}
            </div>

            <Notice tone="warning">
              Gunakan email yang benar-benar bisa kamu buka sekarang karena Magic Link verifikasi
              akan dikirim ke email tersebut.
            </Notice>

            <div className="pt-1">
              <Button
                disabled={!emailValid}
                onClick={() => goToStep(2)}
                className="motion-press gap-2 rounded-xl px-5"
              >
                <span>Lanjut ke Step 2</span>
                <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="relative z-10 mt-6 space-y-5">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Tekan tombol Kirim Link. Sistem akan mengirim tautan melalui{" "}
              <strong className="font-medium text-foreground">Theresa API</strong> dan otomatis
              beralih ke cadangan jika server utama sedang sibuk.
            </p>

            <SignalPipeline compact />

            <div className="space-y-2">
              <Label htmlFor="email-step2">Email Tujuan</Label>
              <Input
                id="email-step2"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="nama@gmail.com"
                className="h-11 rounded-xl"
              />
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <Button
                disabled={!emailValid || sendMutation.isPending}
                onClick={() => sendMutation.mutate(trimmedEmail)}
                className="motion-press gap-2 rounded-xl px-5"
              >
                {sendMutation.isPending ? (
                  <>
                    <i className="fa-solid fa-spinner fa-spin text-xs" aria-hidden="true" />
                    <span>Mengirim link via gateway...</span>
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-paper-plane text-xs" aria-hidden="true" />
                    <span>Kirim Link Sekarang</span>
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                onClick={() => goToStep(1)}
                className="motion-press gap-2 rounded-xl"
              >
                <i className="fa-solid fa-arrow-left text-xs" aria-hidden="true" />
                <span>Kembali</span>
              </Button>
            </div>

            {sendResult && !sendResult.ok && (
              <Notice tone="error">
                {sendResult.message}
                {sendResult.code ? ` (${sendResult.code})` : ""}
              </Notice>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="relative z-10 mt-6 space-y-5">
            {sendResult?.ok && (
              <Notice tone="success">
                Link berhasil dikirim
                {sendResult.providerLabel ? ` melalui ${sendResult.providerLabel}` : ""}. Sekarang
                buka inbox atau folder Spam email kamu.
              </Notice>
            )}

            {linkSentAt !== null && (
              <CountdownBanner secondsLeft={secondsLeft} linkExpired={linkExpired} />
            )}

            <ol className="space-y-3 rounded-xl border border-border bg-surface/55 p-4 text-sm leading-relaxed text-muted-foreground">
              <li>1. Buka aplikasi Gmail atau layanan email yang kamu gunakan.</li>
              <li>2. Cari email terbaru dari Alight Creative / Firebase Auth.</li>
              <li>
                3. Jika tidak ada di Inbox utama, wajib periksa folder{" "}
                <strong className="text-foreground">Spam</strong>, Promotions, dan Junk.
              </li>
              <li>4. Tunggu 15–30 detik lalu tarik layar ke bawah (refresh) jika belum muncul.</li>
            </ol>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <Button onClick={() => goToStep(4)} className="motion-press gap-2 rounded-xl px-5">
                <i className="fa-solid fa-envelope-open-text text-xs" aria-hidden="true" />
                <span>Email Sudah Ditemukan</span>
              </Button>
              <Button
                variant="outline"
                disabled={sendMutation.isPending}
                onClick={() => sendMutation.mutate(trimmedEmail)}
                className="motion-press gap-2 rounded-xl"
              >
                <i
                  className={
                    sendMutation.isPending
                      ? "fa-solid fa-spinner fa-spin text-xs"
                      : "fa-solid fa-rotate-right text-xs"
                  }
                  aria-hidden="true"
                />
                <span>{sendMutation.isPending ? "Mengirim..." : "Kirim ulang link"}</span>
              </Button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="relative z-10 mt-6 space-y-5">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Magic link adalah tautan masuk khusus sekali pakai. Pastikan kamu menyalin URL-nya,
              bukan mengeklik langsung.
            </p>

            {linkSentAt !== null && (
              <CountdownBanner secondsLeft={secondsLeft} linkExpired={linkExpired} />
            )}

            <ol className="space-y-3 rounded-xl border border-border bg-surface/55 p-4 text-sm leading-relaxed text-muted-foreground">
              <li>1. Buka email yang baru kamu terima.</li>
              <li>
                2. Cari tulisan biru{" "}
                <strong className="text-foreground">&ldquo;Sign in to Alight Creative&rdquo;</strong>{" "}
                di dalam isi email.
              </li>
              <li>
                3. Tahan (tap lama) tulisan tersebut sampai muncul menu, lalu pilih{" "}
                <strong className="text-foreground">&ldquo;Salin URL&rdquo;</strong>. Jangan
                langsung diklik.
              </li>
              <li>4. Kembali ke halaman ini lalu lanjut ke Step 5.</li>
            </ol>

            <Notice tone="warning">
              Jangan membagikan magic link atau informasi akun kepada orang lain.
            </Notice>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <Button onClick={() => goToStep(5)} className="motion-press gap-2 rounded-xl px-5">
                <span>Lanjut ke Step 5</span>
                <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                onClick={() => goToStep(3)}
                className="motion-press rounded-xl"
              >
                Kembali
              </Button>
            </div>
          </div>
        )}

        {step === 5 && (
          <form
            className="relative z-10 mt-6 space-y-5"
            onSubmit={(event) => {
              event.preventDefault();
              verifyMutation.mutate({
                email: trimmedEmail,
                magicLink: trimmedLink,
                ...(orderId ? { orderId } : {}),
              });
            }}
          >
            <p className="text-sm leading-relaxed text-muted-foreground">
              Tempel URL Magic Link yang tadi kamu salin ke kolom di bawah, lalu tekan Verifikasi
              &amp; Aktivasi.
            </p>

            {linkSentAt !== null && (
              <CountdownBanner secondsLeft={secondsLeft} linkExpired={linkExpired} />
            )}

            <div className="space-y-2">
              <Label htmlFor="email-step5">Email</Label>
              <Input
                id="email-step5"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="nama@gmail.com"
                className="h-11 rounded-xl"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="magic-link">Magic Link</Label>
                <button
                  type="button"
                  onClick={() => void handlePasteMagicLink()}
                  className="motion-press inline-flex items-center gap-1.5 rounded-lg border border-primary/25 bg-primary/8 px-2.5 py-1 text-xs font-medium text-primary hover:bg-primary/14"
                >
                  <i className="fa-regular fa-clipboard" aria-hidden="true" />
                  <span>Tempel dari Clipboard</span>
                </button>
              </div>
              <Input
                id="magic-link"
                value={magicLink}
                onChange={(event) => setMagicLink(event.target.value)}
                placeholder="https://alight-creative.firebaseapp.com/..."
                autoComplete="off"
                spellCheck={false}
                className="h-11 rounded-xl font-mono text-xs"
              />

              {trimmedLink.length > 0 && (
                <p
                  className={`flex items-center gap-1.5 text-xs ${
                    linkLooksLikeUrl ? "text-success" : "text-warning-foreground"
                  }`}
                >
                  <i
                    className={
                      linkLooksLikeUrl
                        ? "fa-solid fa-circle-check text-success"
                        : "fa-solid fa-triangle-exclamation text-warning"
                    }
                    aria-hidden="true"
                  />
                  <span>
                    {linkLooksLikeUrl
                      ? "Format URL Magic Link terdeteksi valid. Siap diverifikasi."
                      : "Pastikan yang ditempel adalah URL lengkap diawali https:// (bukan teks 'Sign in to Alight Creative')."}
                  </span>
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <Button
                type="submit"
                disabled={!emailValid || trimmedLink.length < 10 || verifyMutation.isPending}
                className="motion-press gap-2 rounded-xl px-5"
              >
                {verifyMutation.isPending ? (
                  <>
                    <i className="fa-solid fa-spinner fa-spin text-xs" aria-hidden="true" />
                    <span>Memverifikasi melalui failover gateway...</span>
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-shield-halved text-xs" aria-hidden="true" />
                    <span>Verifikasi &amp; Aktivasi</span>
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => goToStep(4)}
                className="motion-press rounded-xl"
              >
                Kembali
              </Button>
            </div>

            {verifyResult && !verifyResult.ok && (
              <Notice tone="error">
                {verifyResult.message}
                {verifyResult.code ? ` (${verifyResult.code})` : ""}
              </Notice>
            )}

            {verifyResult &&
              !verifyResult.ok &&
              (verifyResult.code === "INVALID_OOB_CODE" ||
                verifyResult.code === "EXPIRED_OOB_CODE") && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={restartFlow}
                  className="motion-press w-full gap-2 rounded-xl"
                >
                  <i className="fa-solid fa-rotate-left text-xs" aria-hidden="true" />
                  <span>Ulang dari awal</span>
                </Button>
              )}
          </form>
        )}
      </SpotlightSurface>
    </div>
  );
}

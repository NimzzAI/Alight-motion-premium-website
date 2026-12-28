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
import { ProviderSelector } from "@/components/site/activation/ProviderSelector";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GATEWAY_CONFIG, GATEWAY_IDS, type GatewayId } from "@/config/api";
import { useApiHealth, useApiInfo } from "@/hooks/use-api-status";
import { sendMagicLink, verifyMagicLink, type ActionResult } from "@/lib/am-api.functions";

type PersistedState = {
  step: Step;
  email: string;
  magicLink: string;
  provider: GatewayId;
  sentProvider?: GatewayId | undefined;
  orderId?: string | undefined;
  linkSentAt: number | null;
  sendResult: ActionResult | null;
  verifyResult: ActionResult | null;
};

const QUICK_DOMAINS = ["@gmail.com", "@outlook.com", "@yahoo.com"] as const;

function isGatewayId(value: unknown): value is GatewayId {
  return value === "node1" || value === "node2" || value === "node3";
}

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
  const [provider, setProvider] = useState<GatewayId>("node1");
  const [sentProvider, setSentProvider] = useState<GatewayId | undefined>(undefined);
  const [hasExplicitProvider, setHasExplicitProvider] = useState(false);
  const [orderId, setOrderId] = useState<string | undefined>(undefined);
  const [sendResult, setSendResult] = useState<ActionResult | null>(null);
  const [verifyResult, setVerifyResult] = useState<ActionResult | null>(null);
  const [linkSentAt, setLinkSentAt] = useState<number | null>(null);
  const [nowTick, setNowTick] = useState(() => Date.now());
  const [hydrated, setHydrated] = useState(false);

  const info = useApiInfo();
  const health = useApiHealth();
  const send = useServerFn(sendMagicLink);
  const verify = useServerFn(verifyMagicLink);

  const elapsedSeconds = linkSentAt === null ? 0 : Math.floor((nowTick - linkSentAt) / 1000);
  const secondsLeft = Math.max(LINK_LIFETIME_SECONDS - elapsedSeconds, 0);
  const linkExpired = linkSentAt !== null && secondsLeft === 0;

  function goToStep(next: Step) {
    setDirection(next >= step ? "forward" : "back");
    setStep(next);
  }

  function handleSelectProvider(next: GatewayId) {
    setProvider(next);
    setHasExplicitProvider(true);
    setSendResult(null);
  }

  useEffect(() => {
    const persisted = loadPersistedState();
    if (persisted) {
      if (
        persisted.step === 1 ||
        persisted.step === 2 ||
        persisted.step === 3 ||
        persisted.step === 4 ||
        persisted.step === 5
      ) {
        setStep(persisted.step);
      }
      if (persisted.email) setEmail(persisted.email);
      if (persisted.magicLink) setMagicLink(persisted.magicLink);
      if (isGatewayId(persisted.provider)) {
        setProvider(persisted.provider);
        setHasExplicitProvider(true);
      }
      if (isGatewayId(persisted.sentProvider)) setSentProvider(persisted.sentProvider);
      if (persisted.orderId) setOrderId(persisted.orderId);
      if (persisted.linkSentAt) setLinkSentAt(persisted.linkSentAt);
      if (persisted.sendResult) setSendResult(persisted.sendResult);
      if (persisted.verifyResult) setVerifyResult(persisted.verifyResult);
      if (persisted.linkSentAt) setNowTick(Date.now());
    }
    setHydrated(true);
  }, []);

  // Auto-select the first online gateway until the user manually picks one
  useEffect(() => {
    if (!hydrated || hasExplicitProvider) return;
    const activeId = health.data?.activeGatewayId;
    if (activeId && isGatewayId(activeId)) {
      setProvider(activeId);
    }
  }, [hydrated, hasExplicitProvider, health.data?.activeGatewayId]);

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
    savePersistedState({
      step,
      email,
      magicLink,
      provider,
      sentProvider,
      orderId,
      linkSentAt,
      sendResult,
      verifyResult,
    });
  }, [
    hydrated,
    step,
    email,
    magicLink,
    provider,
    sentProvider,
    orderId,
    linkSentAt,
    sendResult,
    verifyResult,
  ]);

  const sendMutation = useMutation({
    mutationFn: (payload: { email: string; provider: GatewayId }) => send({ data: payload }),
    onSuccess: (result) => {
      setSendResult(result);
      if (result.ok) {
        const usedProvider = result.provider ?? provider;
        setProvider(usedProvider);
        setSentProvider(usedProvider);
        setHasExplicitProvider(true);
        setOrderId(result.data?.orderId);
        setMagicLink("");
        setVerifyResult(null);
        setLinkSentAt(Date.now());
        setNowTick(Date.now());
        toast.success(`Magic Link berhasil dikirim via ${GATEWAY_CONFIG[usedProvider].label}.`);
        goToStep(3);
      }
    },
    onError: () =>
      setSendResult({
        ok: false,
        provider,
        message: "Permintaan gagal dikirim. Periksa koneksi internet kamu lalu coba lagi.",
      }),
  });

  const verifyMutation = useMutation({
    mutationFn: (values: {
      email: string;
      magicLink: string;
      provider: GatewayId;
      orderId?: string | undefined;
    }) => verify({ data: values }),
    onSuccess: (result) => setVerifyResult(result),
    onError: () =>
      setVerifyResult({
        ok: false,
        provider,
        message: "Permintaan gagal dikirim. Periksa koneksi internet kamu lalu coba lagi.",
      }),
  });

  function restartFlow() {
    goToStep(1);
    setMagicLink("");
    setOrderId(undefined);
    setSentProvider(undefined);
    setSendResult(null);
    setVerifyResult(null);
    setLinkSentAt(null);
    clearPersistedState();
  }

  function switchToNextProviderAndResend() {
    const onlineOthers = (health.data?.gateways ?? [])
      .filter((g) => g.online && g.id !== provider)
      .map((g) => g.id);
    const currentIndex = GATEWAY_IDS.indexOf(provider);
    const fallbackNext = GATEWAY_IDS[(currentIndex + 1) % GATEWAY_IDS.length] ?? "node2";
    const nextProvider = onlineOthers[0] ?? fallbackNext;

    setProvider(nextProvider);
    setHasExplicitProvider(true);
    setSentProvider(undefined);
    setMagicLink("");
    setOrderId(undefined);
    setSendResult(null);
    setVerifyResult(null);
    setLinkSentAt(null);
    goToStep(2);
    toast.info(`Beralih ke ${GATEWAY_CONFIG[nextProvider].label}. Silakan kirim link baru.`);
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
  const activeProviderCfg = GATEWAY_CONFIG[provider];
  const providerMismatchNotice =
    sentProvider && sentProvider !== provider
      ? `Magic Link sebelumnya dikirim lewat ${GATEWAY_CONFIG[sentProvider].label}. Disarankan verifikasi di provider yang sama agar link tidak terbaca invalid.`
      : undefined;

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
    <div className="space-y-6">
      <ActivationStepper step={step} onSelectStep={goToStep} />

      <div
        key={step}
        className={`ink-paper ${
          direction === "forward" ? "animate-step-enter" : "animate-step-back"
        } p-6 sm:p-8`}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-ink pb-4">
          <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink">
            {STEP_META[step].title}
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            <span className="ink-tag ink-tag--in">
              <i className="fa-solid fa-server text-[11px]" aria-hidden="true" />
              <span>{activeProviderCfg.label}</span>
            </span>
            {emailValid && (
              <span className="ink-tag ink-tag--out">
                <i className="fa-regular fa-envelope text-xs text-signal" aria-hidden="true" />
                <span>{trimmedEmail}</span>
              </span>
            )}
          </div>
        </div>

        {step === 1 && (
          <div className="mt-6 space-y-5">
            <p className="text-sm leading-relaxed text-ink-2">
              Masukkan email aktif dan pilih provider server yang ingin digunakan untuk aktivasi
              Alight Motion Pro.
            </p>

            <div className="space-y-2">
              <Label htmlFor="email-step1" className="text-sm font-semibold text-ink">
                Alamat Email
              </Label>
              <Input
                id="email-step1"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="nama@gmail.com"
                value={email}
                aria-invalid={!emailValid && email.length > 0 ? true : undefined}
                aria-describedby="email-step1-help"
                onChange={(event) => setEmail(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && emailValid) {
                    event.preventDefault();
                    goToStep(2);
                  }
                }}
              />

              {showDomainChips && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs text-ink-muted">Isi cepat:</span>
                  {QUICK_DOMAINS.map((domain) => (
                    <button
                      key={domain}
                      type="button"
                      onClick={() => setEmail(`${trimmedEmail}${domain}`)}
                      className="motion-press rounded-control border border-rule bg-paper-2 px-3 py-1.5 text-xs font-semibold text-ink hover:border-ink-2 hover:bg-paper-3"
                    >
                      {domain}
                    </button>
                  ))}
                </div>
              )}

              <p
                id="email-step1-help"
                className={`min-h-[1lh] text-xs ${
                  !emailValid && email.length > 0 ? "text-destructive" : "text-ink-muted"
                }`}
              >
                {!emailValid && email.length > 0
                  ? "Format email belum benar. Contoh yang benar: nama@gmail.com."
                  : "Contoh: nama@gmail.com"}
              </p>
            </div>

            <ProviderSelector value={provider} onChange={handleSelectProvider} />

            <Notice tone="warning">
              Gunakan email yang benar-benar bisa kamu buka sekarang karena Magic Link verifikasi
              akan dikirim ke email tersebut.
            </Notice>

            <div className="pt-1">
              <Button type="button" disabled={!emailValid} onClick={() => goToStep(2)}>
                <span>Lanjut ke Step 2</span>
                <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="mt-6 space-y-5">
            <p className="text-sm leading-relaxed text-ink-2">
              Pilih provider yang berstatus Online lalu tekan Kirim Link. Jika satu provider sedang
              limit atau bermasalah, kamu bisa langsung pindah ke provider lain di bawah ini.
            </p>

            <ProviderSelector
              value={provider}
              onChange={handleSelectProvider}
              disabled={sendMutation.isPending}
            />

            <div className="space-y-2">
              <Label htmlFor="email-step2" className="text-sm font-semibold text-ink">
                Email Tujuan
              </Label>
              <Input
                id="email-step2"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="nama@gmail.com"
              />
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Button
                type="button"
                disabled={!emailValid || sendMutation.isPending}
                onClick={() => sendMutation.mutate({ email: trimmedEmail, provider })}
              >
                {sendMutation.isPending ? (
                  <>
                    <i className="fa-solid fa-spinner fa-spin text-xs" aria-hidden="true" />
                    <span>Mengirim via {activeProviderCfg.label}…</span>
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-paper-plane text-xs" aria-hidden="true" />
                    <span>Kirim Link via {activeProviderCfg.label}</span>
                  </>
                )}
              </Button>
              <Button type="button" variant="outline" onClick={() => goToStep(1)}>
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
          <div className="mt-6 space-y-5">
            {sendResult?.ok && (
              <Notice tone="success">{sendResult.message}</Notice>
            )}

            {linkSentAt !== null && (
              <CountdownBanner secondsLeft={secondsLeft} linkExpired={linkExpired} />
            )}

            <ol className="ink-ruled text-sm leading-relaxed text-ink-2">
              <li className="py-3">1. Buka aplikasi Gmail atau layanan email yang kamu gunakan.</li>
              <li className="py-3">2. Cari email terbaru dari Alight Creative / Firebase Auth.</li>
              <li className="py-3">
                3. Jika tidak ada di Inbox utama, wajib periksa folder{" "}
                <strong className="font-semibold text-ink">Spam</strong>, Promotions, dan Junk.
              </li>
              <li className="py-3">
                4. Tunggu 15 sampai 30 detik lalu tarik layar ke bawah (refresh) jika belum muncul.
              </li>
            </ol>

            <div className="flex flex-wrap gap-3 pt-1">
              <Button type="button" onClick={() => goToStep(4)}>
                <span>Email Sudah Ditemukan</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={sendMutation.isPending}
                onClick={() => sendMutation.mutate({ email: trimmedEmail, provider })}
              >
                <i
                  className={
                    sendMutation.isPending
                      ? "fa-solid fa-spinner fa-spin text-xs"
                      : "fa-solid fa-rotate-right text-xs"
                  }
                  aria-hidden="true"
                />
                <span>
                  {sendMutation.isPending
                    ? "Mengirim…"
                    : `Kirim ulang (${activeProviderCfg.label})`}
                </span>
              </Button>
              <Button type="button" variant="outline" onClick={() => goToStep(2)}>
                <span>Ganti Provider</span>
              </Button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="mt-6 space-y-5">
            <p className="text-sm leading-relaxed text-ink-2">
              Magic link adalah tautan masuk khusus sekali pakai. Pastikan kamu menyalin URL-nya,
              bukan mengeklik langsung.
            </p>

            {linkSentAt !== null && (
              <CountdownBanner secondsLeft={secondsLeft} linkExpired={linkExpired} />
            )}

            <ol className="ink-ruled text-sm leading-relaxed text-ink-2">
              <li className="py-3">1. Buka email yang baru kamu terima.</li>
              <li className="py-3">
                2. Cari tulisan biru{" "}
                <strong className="font-semibold text-ink">“Sign in to Alight Creative”</strong> di
                dalam isi email.
              </li>
              <li className="py-3">
                3. Tahan (tap lama) tulisan tersebut sampai muncul menu, lalu pilih{" "}
                <strong className="font-semibold text-ink">“Salin URL”</strong>. Jangan langsung
                diklik.
              </li>
              <li className="py-3">4. Kembali ke halaman ini lalu lanjut ke Step 5.</li>
            </ol>

            <Notice tone="warning">
              Jangan membagikan magic link atau informasi akun kepada orang lain.
            </Notice>

            <div className="flex flex-wrap gap-3 pt-1">
              <Button type="button" onClick={() => goToStep(5)}>
                <span>Lanjut ke Step 5</span>
                <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
              </Button>
              <Button type="button" variant="outline" onClick={() => goToStep(3)}>
                Kembali
              </Button>
            </div>
          </div>
        )}

        {step === 5 && (
          <form
            className="mt-6 space-y-5"
            onSubmit={(event) => {
              event.preventDefault();
              const matchingOrderId =
                orderId && (!sentProvider || sentProvider === provider) ? orderId : undefined;
              verifyMutation.mutate({
                email: trimmedEmail,
                magicLink: trimmedLink,
                provider,
                ...(matchingOrderId ? { orderId: matchingOrderId } : {}),
              });
            }}
          >
            <p className="text-sm leading-relaxed text-ink-2">
              Tempel URL Magic Link yang tadi kamu salin ke kolom di bawah, lalu verifikasi
              menggunakan provider yang sama saat pengiriman link.
            </p>

            {linkSentAt !== null && (
              <CountdownBanner secondsLeft={secondsLeft} linkExpired={linkExpired} />
            )}

            <ProviderSelector
              value={provider}
              onChange={(next) => {
                setProvider(next);
                setHasExplicitProvider(true);
                setVerifyResult(null);
              }}
              disabled={verifyMutation.isPending}
              compact
              lockedNotice={providerMismatchNotice}
            />

            <div className="space-y-2">
              <Label htmlFor="email-step5" className="text-sm font-semibold text-ink">
                Email
              </Label>
              <Input
                id="email-step5"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="nama@gmail.com"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="magic-link" className="text-sm font-semibold text-ink">
                  Magic Link
                </Label>
                <button
                  type="button"
                  onClick={() => void handlePasteMagicLink()}
                  className="ink-link text-xs"
                >
                  Tempel dari Clipboard
                </button>
              </div>
              <Input
                id="magic-link"
                value={magicLink}
                onChange={(event) => setMagicLink(event.target.value)}
                placeholder="https://alight-creative.firebaseapp.com/…"
                autoComplete="off"
                spellCheck={false}
                aria-describedby="magic-link-help"
                className="font-mono text-sm"
              />

              <p
                id="magic-link-help"
                className={`min-h-[1lh] text-xs ${
                  trimmedLink.length === 0
                    ? "text-ink-muted"
                    : linkLooksLikeUrl
                      ? "text-signal"
                      : "text-warning-foreground"
                }`}
              >
                {trimmedLink.length === 0
                  ? "Tempel tautan lengkap yang diawali https://"
                  : linkLooksLikeUrl
                    ? "Format URL Magic Link terdeteksi valid. Siap diverifikasi."
                    : "Pastikan yang ditempel adalah URL lengkap diawali https:// (bukan teks ‘Sign in to Alight Creative’)."}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Button
                type="submit"
                disabled={!emailValid || trimmedLink.length < 10 || verifyMutation.isPending}
              >
                {verifyMutation.isPending ? (
                  <>
                    <i className="fa-solid fa-spinner fa-spin text-xs" aria-hidden="true" />
                    <span>Memverifikasi via {activeProviderCfg.label}…</span>
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-shield-halved text-xs" aria-hidden="true" />
                    <span>Verifikasi via {activeProviderCfg.label}</span>
                  </>
                )}
              </Button>
              <Button type="button" variant="outline" onClick={() => goToStep(4)}>
                Kembali
              </Button>
            </div>

            {verifyResult && !verifyResult.ok && (
              <div className="space-y-3">
                <Notice tone="error">
                  <span className="font-semibold">
                    {verifyResult.provider
                      ? `${GATEWAY_CONFIG[verifyResult.provider].label}: `
                      : ""}
                  </span>
                  {verifyResult.message}
                  {verifyResult.code ? ` (${verifyResult.code})` : ""}
                </Notice>

                <div className="flex flex-wrap gap-2.5">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={switchToNextProviderAndResend}
                    className="flex-1"
                  >
                    <i className="fa-solid fa-shuffle text-xs" aria-hidden="true" />
                    <span>Coba Provider Lain (Kirim Link Baru)</span>
                  </Button>
                  <Button type="button" variant="outline" onClick={restartFlow}>
                    <i className="fa-solid fa-rotate-left text-xs" aria-hidden="true" />
                    <span>Ulang dari awal</span>
                  </Button>
                </div>
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
}

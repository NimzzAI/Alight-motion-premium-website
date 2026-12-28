import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { API_ENDPOINTS, GATEWAY_CONFIG, type GatewayId } from "@/config/api";

export type GatewayHealthItem = {
  id: GatewayId;
  priority: number;
  label: string;
  tierLabel: string;
  online: boolean;
  configured: boolean;
  latencyMs?: number | undefined;
  note?: string | undefined;
};

export type HealthResult = {
  online: boolean;
  activeGateway?: string | undefined;
  activeGatewayId?: GatewayId | undefined;
  version?: string | undefined;
  uptime?: number | undefined;
  ts?: string | undefined;
  checkedAt: string;
  gateways: GatewayHealthItem[];
};

export type PlanInfo = {
  name?: string | undefined;
  type?: string | undefined;
  duration?: string | undefined;
};

export type InfoResult = {
  ok: boolean;
  plan?: PlanInfo | undefined;
  benefits?: string[] | undefined;
};

export type ActionResult = {
  ok: boolean;
  message: string;
  code?: string | undefined;
  provider?: GatewayId | undefined;
  data?:
    | {
        email?: string | undefined;
        uid?: string | undefined;
        orderId?: string | undefined;
        plan?: string | undefined;
        duration?: string | undefined;
        validUntil?: string | undefined;
        benefits?: string[] | undefined;
      }
    | undefined;
};

const SENSITIVE = /token|secret|credential|password|cookie|refresh|idtoken|apikey|authorization/i;

function readServerEnv(...keys: string[]): string | undefined {
  if (typeof process === "undefined" || !process.env) return undefined;
  for (const key of keys) {
    const val = process.env[key]?.trim();
    if (val) return val;
  }
  return undefined;
}

function getTheresavKey(): string | undefined {
  return readServerEnv("THERESAV_API_KEY", "API_THERESAV", "THERESAV_KEY");
}

function getKyuKey(): string | undefined {
  return readServerEnv("KYU_API_KEY", "KYZZ_API_KEY", "APIKEY_KYU_API", "KYU_KEY");
}

function getLegacyBaseUrl(): string {
  return (
    readServerEnv("LEGACY_API_BASE_URL", "VITE_API_BASE_URL") ?? GATEWAY_CONFIG.node3.baseUrl
  ).replace(/\/+$/, "");
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function pickString(source: Record<string, unknown>, keys: string[]): string | undefined {
  for (const key of keys) {
    const value = source[key];
    if (typeof value === "string" && value.trim() !== "" && !SENSITIVE.test(key)) {
      return value.trim();
    }
  }
  return undefined;
}

function sanitizeErrorMessage(raw: string | undefined, fallbackCode?: string): string {
  if (!raw || SENSITIVE.test(raw)) return errorMessageFor(fallbackCode);
  return raw;
}

function normalizeErrorCode(payload: Record<string, unknown>, status: number): string {
  const rawCode =
    pickString(payload, ["code", "errorCode", "reason"]) ??
    (typeof payload["error"] === "string" && /^[A-Z0-9_ -]{3,40}$/i.test(payload["error"])
      ? payload["error"]
      : undefined) ??
    (status >= 500 ? "SERVER_ERROR" : "UNKNOWN_ERROR");
  const normalized = rawCode
    .toUpperCase()
    .replace(/[^A-Z0-9_]/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_|_$/g, "");
  return normalized || "UNKNOWN_ERROR";
}

function extractErrorMessage(payload: Record<string, unknown>): string | undefined {
  const details = payload["details"];
  if (Array.isArray(details)) {
    const detailMsgs = details
      .map((item) => pickString(asRecord(item), ["message", "msg", "error"]))
      .filter((msg): msg is string => Boolean(msg && !SENSITIVE.test(msg)));
    if (detailMsgs.length > 0) {
      return detailMsgs.join(" ");
    }
  }
  return pickString(payload, ["message", "msg", "error", "detail", "description"]);
}

function normalizeMagicLink(raw: string): string {
  let cleaned = raw
    .trim()
    .replace(/[\r\n\t]+/g, "")
    .replace(/&amp;/gi, "&");
  if (
    (cleaned.startsWith("<") && cleaned.endsWith(">")) ||
    (cleaned.startsWith('"') && cleaned.endsWith('"')) ||
    (cleaned.startsWith("'") && cleaned.endsWith("'"))
  ) {
    cleaned = cleaned.slice(1, -1).trim();
  }
  return cleaned;
}

function isUserInputError(code: string, message?: string): boolean {
  const haystack = `${code} ${message ?? ""}`.toUpperCase();
  return (
    haystack.includes("INVALID_EMAIL") ||
    haystack.includes("INVALID_OOB_CODE") ||
    haystack.includes("EXPIRED_OOB_CODE") ||
    haystack.includes("OOB_CODE") ||
    haystack.includes("OOB CODE") ||
    haystack.includes("INVALID OOB") ||
    haystack.includes("EMAIL TIDAK VALID") ||
    haystack.includes("LINK TIDAK VALID") ||
    haystack.includes("LINK INVALID") ||
    haystack.includes("SUDAH DIPAKAI") ||
    haystack.includes("ALREADY USED") ||
    haystack.includes("ALREADY BEEN USED") ||
    haystack.includes("KEDALUWARSA") ||
    haystack.includes("EXPIRED")
  );
}

function isProviderFailure(
  status: number,
  payload: Record<string, unknown>,
  rawMessage?: string,
): boolean {
  if (status >= 500 || status === 401 || status === 403 || status === 404 || status === 429) {
    return true;
  }
  const msg = `${rawMessage ?? ""} ${String(payload["error"] ?? "")}`.toLowerCase();
  if (
    /apikey|api key|unauthorized|forbidden|limit|quota|rate limit|maintenance|unavailable|timeout|502|503|504|500|bad gateway|request failed with status code|econnrefused|fetch failed/.test(
      msg,
    )
  ) {
    return true;
  }
  return false;
}

function readableError(
  payload: Record<string, unknown>,
  status: number,
  provider?: GatewayId,
): ActionResult {
  const code = normalizeErrorCode(payload, status);
  const rawMessage = extractErrorMessage(payload);
  const generic = code === "UNKNOWN_ERROR" || code === "SERVER_ERROR";
  return {
    ok: false,
    ...(generic ? {} : { code }),
    ...(provider ? { provider } : {}),
    message: sanitizeErrorMessage(rawMessage, code),
  };
}

export function errorMessageFor(code?: string): string {
  switch (code) {
    case "INVALID_EMAIL":
      return "Format email tidak valid. Contoh yang benar: nama@gmail.com";
    case "INVALID_OOB_CODE":
      return "Link tidak valid atau sudah tidak dapat digunakan. Minta link baru melalui proses pengiriman email.";
    case "EXPIRED_OOB_CODE":
      return "Link sudah kedaluwarsa. Kirim link baru dan gunakan sebelum masa berlakunya habis.";
    case "TOO_MANY_ATTEMPTS":
    case "TOO_MANY_ATTEMPTS_TRY_LATER":
      return "Terlalu banyak percobaan. Tunggu beberapa saat sebelum mencoba lagi.";
    case "PROVIDER_NOT_CONFIGURED":
      return "Provider yang dipilih belum aktif di server. Silakan pilih provider lain yang berstatus Online.";
    case "PROVIDER_OFFLINE":
      return "Provider yang dipilih sedang tidak merespons. Coba pilih provider lain lalu ulangi.";
    case "API_OFFLINE":
      return "Semua gateway API sedang tidak dapat dihubungi. Periksa koneksi internet lalu tekan Refresh Status.";
    case "ACTIVATION_FAILED":
      return "Link berhasil diproses, tetapi layanan aktivasi belum berhasil menyelesaikan proses. Coba ganti provider lain atau ulangi nanti.";
    default:
      return "Terjadi kesalahan saat memproses permintaan. Silakan coba beberapa saat lagi.";
  }
}

async function fetchJson(
  url: string,
  init?: RequestInit,
  timeoutMs = 25000,
): Promise<{ status: number; payload: Record<string, unknown> } | null> {
  try {
    const response = await fetch(url, {
      ...init,
      signal: AbortSignal.timeout(timeoutMs),
    });
    let payload: Record<string, unknown> = {};
    try {
      const parsed = await response.json();
      payload = asRecord(parsed);
    } catch {
      payload = {};
    }
    return { status: response.status, payload };
  } catch {
    return null;
  }
}

function isPayloadSuccess(status: number, payload: Record<string, unknown>): boolean {
  if (status < 200 || status >= 400) return false;
  if (payload["status"] === false || payload["ok"] === false || payload["success"] === false) {
    return false;
  }
  if (typeof payload["error"] === "string" && payload["error"].trim() !== "") {
    return false;
  }
  return true;
}

function extractVerifiedData(
  payload: Record<string, unknown>,
  fallbackEmail: string,
  fallbackOrderId?: string,
) {
  const nested = asRecord(payload["data"] ?? payload["result"]);
  const deepNested = asRecord(nested["data"] ?? nested["result"]);
  const userObj = asRecord(nested["user"] ?? deepNested["user"] ?? payload["user"]);
  const premiumObj = asRecord(
    nested["premium"] ?? deepNested["premium"] ?? payload["premium"] ?? nested,
  );
  const rawPlan =
    premiumObj["plan"] ??
    deepNested["plan"] ??
    nested["plan"] ??
    payload["plan"] ??
    premiumObj["membership"];
  const planObject = typeof rawPlan === "string" ? { name: rawPlan } : asRecord(rawPlan);

  const benefits = [
    premiumObj["benefits"],
    deepNested["benefits"],
    nested["benefits"],
    payload["benefits"],
  ].find((value) => Array.isArray(value)) as unknown[] | undefined;

  const merged = { ...payload, ...nested, ...deepNested, ...premiumObj, ...userObj };

  const uid =
    pickString(userObj, ["uid", "userId", "id"]) ?? pickString(merged, ["uid", "userId"]);
  const orderId =
    pickString(premiumObj, ["orderId", "order_id", "orderid"]) ??
    pickString(merged, ["orderId", "order_id", "orderid"]) ??
    fallbackOrderId;

  return {
    email: pickString(merged, ["email"]) ?? fallbackEmail,
    uid,
    orderId,
    plan:
      pickString(planObject, ["name", "type", "title"]) ??
      pickString(merged, ["planName", "package", "tier"]) ??
      "Alight Motion Pro / Member",
    duration:
      pickString(planObject, ["duration", "period"]) ??
      pickString(merged, ["duration", "period"]),
    validUntil: pickString(merged, [
      "validUntil",
      "valid_until",
      "expiresAt",
      "expires_at",
      "expiry",
      "expireAt",
      "until",
    ]),
    benefits: benefits?.filter((b): b is string => typeof b === "string"),
  };
}

function extractSendOrderId(payload: Record<string, unknown>): string | undefined {
  const nested = asRecord(payload["data"] ?? payload["result"]);
  const deepNested = asRecord(nested["data"] ?? nested["result"]);
  const orderObj = asRecord(nested["order"] ?? deepNested["order"] ?? payload["order"]);
  const merged = { ...payload, ...nested, ...deepNested };
  return (
    pickString(merged, ["orderid", "orderId", "order_id", "orderID"]) ??
    pickString(orderObj, ["orderid", "orderId", "order_id", "id"])
  );
}

async function probeTheresavHealth(): Promise<GatewayHealthItem> {
  const cfg = GATEWAY_CONFIG.node1;
  const configured = Boolean(getTheresavKey());
  const started = Date.now();
  try {
    const res = await fetch(`${cfg.baseUrl}${cfg.healthPath}`, {
      method: "GET",
      signal: AbortSignal.timeout(6500),
    });
    const latencyMs = Date.now() - started;
    return {
      id: cfg.id,
      priority: cfg.priority,
      label: cfg.label,
      tierLabel: cfg.tierLabel,
      online: res.ok && configured,
      configured,
      latencyMs,
      note: !configured
        ? "Node dalam mode siaga konfigurasi"
        : res.ok
          ? "Node utama aktif & siap melayani"
          : `HTTP ${res.status}`,
    };
  } catch {
    return {
      id: cfg.id,
      priority: cfg.priority,
      label: cfg.label,
      tierLabel: cfg.tierLabel,
      online: false,
      configured,
      note: configured ? "Tidak merespons / timeout" : "Node dalam mode siaga konfigurasi",
    };
  }
}

async function probeKyuHealth(): Promise<GatewayHealthItem> {
  const cfg = GATEWAY_CONFIG.node2;
  const configured = Boolean(getKyuKey());
  const started = Date.now();
  try {
    const res = await fetch(`${cfg.baseUrl}${cfg.healthPath}`, {
      method: "HEAD",
      signal: AbortSignal.timeout(6500),
    });
    const latencyMs = Date.now() - started;
    return {
      id: cfg.id,
      priority: cfg.priority,
      label: cfg.label,
      tierLabel: cfg.tierLabel,
      online: res.ok && configured,
      configured,
      latencyMs,
      note: !configured
        ? "Node dalam mode siaga konfigurasi"
        : res.ok
          ? "Node cadangan #1 siap digunakan"
          : `HTTP ${res.status}`,
    };
  } catch {
    return {
      id: cfg.id,
      priority: cfg.priority,
      label: cfg.label,
      tierLabel: cfg.tierLabel,
      online: false,
      configured,
      note: configured ? "Tidak merespons / timeout" : "Node dalam mode siaga konfigurasi",
    };
  }
}

async function probeLegacyHealth(): Promise<{
  item: GatewayHealthItem;
  version?: string | undefined;
  uptime?: number | undefined;
  ts?: string | undefined;
}> {
  const cfg = GATEWAY_CONFIG.node3;
  const baseUrl = getLegacyBaseUrl();
  const started = Date.now();
  const result = await fetchJson(
    `${baseUrl}${API_ENDPOINTS.health}`,
    {
      headers: {
        "content-type": "application/json",
        origin: baseUrl,
        referer: `${baseUrl}/`,
      },
    },
    6500,
  );
  const latencyMs = Date.now() - started;
  const isOnline = Boolean(
    result &&
      result.status < 400 &&
      (result.payload["status"] === "online" || result.payload["status"] === true),
  );

  return {
    item: {
      id: cfg.id,
      priority: cfg.priority,
      label: cfg.label,
      tierLabel: cfg.tierLabel,
      online: isOnline,
      configured: true,
      latencyMs: result ? latencyMs : undefined,
      note: isOnline ? "Gateway cadangan tier 3 aktif" : "Gateway cadangan sedang offline",
    },
    version:
      result && typeof result.payload["version"] === "string"
        ? result.payload["version"]
        : undefined,
    uptime:
      result && typeof result.payload["uptime"] === "number"
        ? result.payload["uptime"]
        : undefined,
    ts: result && typeof result.payload["ts"] === "string" ? result.payload["ts"] : undefined,
  };
}

export const getHealth = createServerFn({ method: "GET" }).handler(
  async (): Promise<HealthResult> => {
    const checkedAt = new Date().toISOString();
    const [theresav, kyu, legacy] = await Promise.all([
      probeTheresavHealth(),
      probeKyuHealth(),
      probeLegacyHealth(),
    ]);

    const gateways: GatewayHealthItem[] = [theresav, kyu, legacy.item];
    const primaryOnline = gateways.find((g) => g.online);

    return {
      online: Boolean(primaryOnline),
      activeGateway: primaryOnline?.label,
      activeGatewayId: primaryOnline?.id,
      version: legacy.version ?? "2.0.0",
      uptime: legacy.uptime,
      ts: legacy.ts ?? checkedAt,
      checkedAt,
      gateways,
    };
  },
);

const DEFAULT_PLAN_INFO: InfoResult = {
  ok: true,
  plan: {
    name: "Alight Motion Pro / Member",
    type: "Yearly VIP License",
    duration: "1 Tahun",
  },
  benefits: [
    "Tanpa watermark di seluruh ekspor video & gambar",
    "Akses penuh seluruh efek Pro, transisi, & vektor",
    "Dukungan ekspor XML, MP4, GIF, dan PNG Sequence",
    "Multi-tier gateway failover otomatis (3 server)",
  ],
};

export const getInfo = createServerFn({ method: "GET" }).handler(async (): Promise<InfoResult> => {
  const baseUrl = getLegacyBaseUrl();
  const result = await fetchJson(
    `${baseUrl}${API_ENDPOINTS.info}`,
    {
      headers: {
        "content-type": "application/json",
        origin: baseUrl,
        referer: `${baseUrl}/`,
      },
    },
    8000,
  );
  if (!result || result.status >= 400) return DEFAULT_PLAN_INFO;
  const payload = result.payload;
  const plan = asRecord(payload["plan"]);
  const benefits = Array.isArray(payload["benefits"])
    ? (payload["benefits"] as unknown[]).filter((b): b is string => typeof b === "string")
    : undefined;
  return {
    ok: true,
    plan: {
      name: typeof plan["name"] === "string" ? plan["name"] : DEFAULT_PLAN_INFO.plan?.name,
      type: typeof plan["type"] === "string" ? plan["type"] : DEFAULT_PLAN_INFO.plan?.type,
      duration:
        typeof plan["duration"] === "string" ? plan["duration"] : DEFAULT_PLAN_INFO.plan?.duration,
    },
    benefits: benefits && benefits.length > 0 ? benefits : DEFAULT_PLAN_INFO.benefits,
  };
});

type ProviderCallOutcome =
  | { kind: "success"; result: ActionResult }
  | { kind: "user_error"; result: ActionResult }
  | { kind: "not_configured"; result: ActionResult }
  | { kind: "unreachable"; result: ActionResult }
  | { kind: "fallback"; error?: ActionResult | undefined };

async function sendViaTheresav(email: string): Promise<ProviderCallOutcome> {
  const cfg = GATEWAY_CONFIG.node1;
  const apiKey = getTheresavKey();
  if (!apiKey) {
    return {
      kind: "not_configured",
      result: {
        ok: false,
        code: "PROVIDER_NOT_CONFIGURED",
        provider: cfg.id,
        message: `${cfg.label} belum aktif di server. Silakan pilih provider lain yang berstatus Online.`,
      },
    };
  }

  const url = new URL(`${cfg.baseUrl}${cfg.sendPath}`);
  url.searchParams.set("apikey", apiKey);
  url.searchParams.set("email", email);

  const res = await fetchJson(url.toString(), { method: "GET" });
  if (!res) {
    return {
      kind: "unreachable",
      result: {
        ok: false,
        code: "PROVIDER_OFFLINE",
        provider: cfg.id,
        message: `${cfg.label} sedang tidak merespons. Coba pilih provider lain.`,
      },
    };
  }

  if (isPayloadSuccess(res.status, res.payload)) {
    const orderId = extractSendOrderId(res.payload);
    return {
      kind: "success",
      result: {
        ok: true,
        provider: cfg.id,
        message: `Link berhasil dikirim via ${cfg.label}. Sekarang buka inbox atau folder Spam email kamu.`,
        data: { email, ...(orderId ? { orderId } : {}) },
      },
    };
  }

  const rawMsg = extractErrorMessage(res.payload);
  const err = readableError(res.payload, res.status, cfg.id);
  if (!isProviderFailure(res.status, res.payload, rawMsg) && isUserInputError(err.code ?? "", rawMsg)) {
    return { kind: "user_error", result: err };
  }
  return { kind: "fallback", error: err };
}

async function sendViaKyu(email: string): Promise<ProviderCallOutcome> {
  const cfg = GATEWAY_CONFIG.node2;
  const apiKey = getKyuKey();
  if (!apiKey) {
    return {
      kind: "not_configured",
      result: {
        ok: false,
        code: "PROVIDER_NOT_CONFIGURED",
        provider: cfg.id,
        message: `${cfg.label} belum aktif di server. Silakan pilih provider lain yang berstatus Online.`,
      },
    };
  }

  const url = new URL(`${cfg.baseUrl}${cfg.sendPath}`);
  url.searchParams.set("email", email);

  const res = await fetchJson(url.toString(), {
    method: "GET",
    headers: { "x-api-key": apiKey },
  });
  if (!res) {
    return {
      kind: "unreachable",
      result: {
        ok: false,
        code: "PROVIDER_OFFLINE",
        provider: cfg.id,
        message: `${cfg.label} sedang tidak merespons. Coba pilih provider lain.`,
      },
    };
  }

  if (isPayloadSuccess(res.status, res.payload)) {
    const orderId = extractSendOrderId(res.payload);
    return {
      kind: "success",
      result: {
        ok: true,
        provider: cfg.id,
        message: `Link berhasil dikirim via ${cfg.label}. Sekarang buka inbox atau folder Spam email kamu.`,
        data: { email, ...(orderId ? { orderId } : {}) },
      },
    };
  }

  const rawMsg = extractErrorMessage(res.payload);
  const err = readableError(res.payload, res.status, cfg.id);
  if (!isProviderFailure(res.status, res.payload, rawMsg) && isUserInputError(err.code ?? "", rawMsg)) {
    return { kind: "user_error", result: err };
  }
  return { kind: "fallback", error: err };
}

async function sendViaLegacy(email: string): Promise<ProviderCallOutcome> {
  const cfg = GATEWAY_CONFIG.node3;
  const baseUrl = getLegacyBaseUrl();
  const res = await fetchJson(`${baseUrl}${API_ENDPOINTS.sendLink}`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: baseUrl,
      referer: `${baseUrl}/`,
    },
    body: JSON.stringify({ email }),
  });
  if (!res) {
    return {
      kind: "unreachable",
      result: {
        ok: false,
        code: "PROVIDER_OFFLINE",
        provider: cfg.id,
        message: `${cfg.label} sedang tidak merespons. Coba pilih provider lain.`,
      },
    };
  }

  if (isPayloadSuccess(res.status, res.payload)) {
    const orderId = extractSendOrderId(res.payload);
    return {
      kind: "success",
      result: {
        ok: true,
        provider: cfg.id,
        message: `Link berhasil dikirim via ${cfg.label}. Sekarang buka inbox atau folder Spam email kamu.`,
        data: { email, ...(orderId ? { orderId } : {}) },
      },
    };
  }

  return { kind: "user_error", result: readableError(res.payload, res.status, cfg.id) };
}

const gatewayIdSchema = z.enum(["node1", "node2", "node3"]);

const emailSchema = z.object({
  email: z.string().trim().min(3).max(320),
  provider: gatewayIdSchema.optional(),
});

const SEND_BY_PROVIDER: Record<GatewayId, (email: string) => Promise<ProviderCallOutcome>> = {
  node1: sendViaTheresav,
  node2: sendViaKyu,
  node3: sendViaLegacy,
};

export const sendMagicLink = createServerFn({ method: "POST" })
  .validator((data: unknown) => emailSchema.parse(data))
  .handler(async ({ data }): Promise<ActionResult> => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) {
      return { ok: false, code: "INVALID_EMAIL", message: errorMessageFor("INVALID_EMAIL") };
    }

    if (data.provider) {
      const outcome = await SEND_BY_PROVIDER[data.provider](data.email);
      if (outcome.kind === "fallback") {
        return (
          outcome.error ?? {
            ok: false,
            code: "PROVIDER_OFFLINE",
            provider: data.provider,
            message: `${GATEWAY_CONFIG[data.provider].label} gagal mengirim link. Coba pilih provider lain.`,
          }
        );
      }
      return outcome.result;
    }

    const tiers: GatewayId[] = ["node1", "node2", "node3"];
    let lastError: ActionResult | undefined;

    for (const providerId of tiers) {
      const outcome = await SEND_BY_PROVIDER[providerId](data.email);
      if (outcome.kind === "success" || outcome.kind === "user_error") {
        return outcome.result;
      }
      if (outcome.kind === "fallback" && outcome.error) {
        lastError = outcome.error;
      }
    }

    return (
      lastError ?? {
        ok: false,
        code: "API_OFFLINE",
        message: errorMessageFor("API_OFFLINE"),
      }
    );
  });

async function verifyViaTheresav(
  email: string,
  magicLink: string,
  orderId?: string,
): Promise<ProviderCallOutcome> {
  const cfg = GATEWAY_CONFIG.node1;
  const apiKey = getTheresavKey();
  if (!apiKey) {
    return {
      kind: "not_configured",
      result: {
        ok: false,
        code: "PROVIDER_NOT_CONFIGURED",
        provider: cfg.id,
        message: `${cfg.label} belum aktif di server. Silakan pilih provider lain yang berstatus Online.`,
      },
    };
  }

  const url = new URL(`${cfg.baseUrl}${cfg.verifyPath}`);
  url.searchParams.set("apikey", apiKey);
  url.searchParams.set("email", email);
  url.searchParams.set("link", magicLink);
  if (orderId) url.searchParams.set("orderid", orderId);

  const res = await fetchJson(url.toString(), { method: "GET" }, 30000);
  if (!res) {
    return {
      kind: "unreachable",
      result: {
        ok: false,
        code: "PROVIDER_OFFLINE",
        provider: cfg.id,
        message: `${cfg.label} sedang tidak merespons. Coba pilih provider lain dan kirim link baru.`,
      },
    };
  }

  if (isPayloadSuccess(res.status, res.payload)) {
    const verifiedData = extractVerifiedData(res.payload, email, orderId);
    return {
      kind: "success",
      result: {
        ok: true,
        provider: cfg.id,
        message: `Verifikasi berhasil via ${cfg.label}.`,
        data: verifiedData,
      },
    };
  }

  const err = readableError(res.payload, res.status, cfg.id);
  // Only allow fallback on auth rejection before the one-time magic link could be consumed
  if (res.status === 401 || res.status === 403) {
    return { kind: "fallback", error: err };
  }
  return { kind: "user_error", result: err };
}

async function verifyViaKyu(
  email: string,
  magicLink: string,
  orderId?: string,
): Promise<ProviderCallOutcome> {
  const cfg = GATEWAY_CONFIG.node2;
  const apiKey = getKyuKey();
  if (!apiKey) {
    return {
      kind: "not_configured",
      result: {
        ok: false,
        code: "PROVIDER_NOT_CONFIGURED",
        provider: cfg.id,
        message: `${cfg.label} belum aktif di server. Silakan pilih provider lain yang berstatus Online.`,
      },
    };
  }

  const url = new URL(`${cfg.baseUrl}${cfg.verifyPath}`);
  url.searchParams.set("email", email);
  url.searchParams.set("link", magicLink);

  const res = await fetchJson(
    url.toString(),
    {
      method: "GET",
      headers: { "x-api-key": apiKey },
    },
    30000,
  );
  if (!res) {
    return {
      kind: "unreachable",
      result: {
        ok: false,
        code: "PROVIDER_OFFLINE",
        provider: cfg.id,
        message: `${cfg.label} sedang tidak merespons. Coba pilih provider lain dan kirim link baru.`,
      },
    };
  }

  if (isPayloadSuccess(res.status, res.payload)) {
    const verifiedData = extractVerifiedData(res.payload, email, orderId);
    return {
      kind: "success",
      result: {
        ok: true,
        provider: cfg.id,
        message: `Verifikasi berhasil via ${cfg.label}.`,
        data: verifiedData,
      },
    };
  }

  const err = readableError(res.payload, res.status, cfg.id);
  if (res.status === 401 || res.status === 403) {
    return { kind: "fallback", error: err };
  }
  return { kind: "user_error", result: err };
}

async function verifyViaLegacy(
  email: string,
  magicLink: string,
  orderId?: string,
): Promise<ProviderCallOutcome> {
  const cfg = GATEWAY_CONFIG.node3;
  const baseUrl = getLegacyBaseUrl();
  const res = await fetchJson(
    `${baseUrl}${API_ENDPOINTS.verify}`,
    {
      method: "POST",
      headers: {
        "content-type": "application/json",
        origin: baseUrl,
        referer: `${baseUrl}/`,
      },
      body: JSON.stringify({ email, magicLink }),
    },
    30000,
  );
  if (!res) {
    return {
      kind: "unreachable",
      result: {
        ok: false,
        code: "PROVIDER_OFFLINE",
        provider: cfg.id,
        message: `${cfg.label} sedang tidak merespons. Coba pilih provider lain dan kirim link baru.`,
      },
    };
  }

  if (isPayloadSuccess(res.status, res.payload)) {
    const verifiedData = extractVerifiedData(res.payload, email, orderId);
    return {
      kind: "success",
      result: {
        ok: true,
        provider: cfg.id,
        message: `Verifikasi berhasil via ${cfg.label}.`,
        data: verifiedData,
      },
    };
  }

  return { kind: "user_error", result: readableError(res.payload, res.status, cfg.id) };
}

const verifySchema = z.object({
  email: z.string().trim().min(3).max(320),
  magicLink: z.string().trim().min(10).max(4000),
  orderId: z.string().trim().max(160).optional(),
  provider: gatewayIdSchema.optional(),
});

const VERIFY_BY_PROVIDER: Record<
  GatewayId,
  (email: string, magicLink: string, orderId?: string) => Promise<ProviderCallOutcome>
> = {
  node1: verifyViaTheresav,
  node2: verifyViaKyu,
  node3: verifyViaLegacy,
};

async function recordTestimonialSafely(data: ActionResult["data"]) {
  if (!data) return;
  try {
    const { recordActivationTestimonial } = await import("@/lib/testimonials.functions");
    recordActivationTestimonial(data);
  } catch {
    // non-blocking testimonial recording
  }
}

export const verifyMagicLink = createServerFn({ method: "POST" })
  .validator((data: unknown) => verifySchema.parse(data))
  .handler(async ({ data }): Promise<ActionResult> => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) {
      return { ok: false, code: "INVALID_EMAIL", message: errorMessageFor("INVALID_EMAIL") };
    }

    const cleanedLink = normalizeMagicLink(data.magicLink);

    if (data.provider) {
      const outcome = await VERIFY_BY_PROVIDER[data.provider](
        data.email,
        cleanedLink,
        data.orderId,
      );
      if (outcome.kind === "success") {
        await recordTestimonialSafely(outcome.result.data);
        return outcome.result;
      }
      if (outcome.kind === "fallback") {
        return (
          outcome.error ?? {
            ok: false,
            code: "PROVIDER_OFFLINE",
            provider: data.provider,
            message: `${GATEWAY_CONFIG[data.provider].label} gagal memverifikasi link. Coba pilih provider lain dan kirim link baru.`,
          }
        );
      }
      return outcome.result;
    }

    // Legacy fallback when no explicit provider is passed:
    // Only skip unconfigured/unreachable/auth-rejected providers; never re-submit an already-touched magic link.
    const tiers: GatewayId[] = ["node1", "node2", "node3"];
    let lastError: ActionResult | undefined;

    for (const providerId of tiers) {
      const outcome = await VERIFY_BY_PROVIDER[providerId](
        data.email,
        cleanedLink,
        data.orderId,
      );
      if (outcome.kind === "success") {
        await recordTestimonialSafely(outcome.result.data);
        return outcome.result;
      }
      if (outcome.kind === "user_error") {
        return outcome.result;
      }
      if (outcome.kind === "fallback" && outcome.error) {
        lastError = outcome.error;
      }
    }

    return (
      lastError ?? {
        ok: false,
        code: "API_OFFLINE",
        message: errorMessageFor("API_OFFLINE"),
      }
    );
  });

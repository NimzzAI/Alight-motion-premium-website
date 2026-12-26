export const API_BASE_URL =
  import.meta.env["VITE_API_BASE_URL"] ?? "https://am-premium-nimzz.vercel.app";

export const API_ENDPOINTS = {
  health: "/api/health",
  info: "/api/info",
  sendLink: "/api/send-link",
  verify: "/api/verify",
} as const;

export const GATEWAY_CONFIG = {
  theresav: {
    id: "theresav" as const,
    priority: 1,
    label: "Theresa API",
    tierLabel: "Primary Gateway",
    baseUrl: "https://api.theresav.eu",
    sendPath: "/api/premium/alightmotion/send",
    verifyPath: "/api/premium/alightmotion/verify",
    healthPath: "/endpoints",
  },
  kyu: {
    id: "kyu" as const,
    priority: 2,
    label: "Kyzz API",
    tierLabel: "Fallback #1",
    baseUrl: "https://api.kyzzz.xyz",
    sendPath: "/api/premium/amprem",
    verifyPath: "/api/premium/amprem-verif",
    healthPath: "/openapi.json",
  },
  legacy: {
    id: "legacy" as const,
    priority: 3,
    label: "Nimzz Gateway",
    tierLabel: "Fallback #2",
    baseUrl: API_BASE_URL,
    sendPath: API_ENDPOINTS.sendLink,
    verifyPath: API_ENDPOINTS.verify,
    healthPath: API_ENDPOINTS.health,
  },
} as const;

export type GatewayId = keyof typeof GATEWAY_CONFIG;

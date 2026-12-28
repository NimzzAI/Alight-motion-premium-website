export const API_BASE_URL =
  import.meta.env["VITE_API_BASE_URL"] ?? "https://am-premium-nimzz.vercel.app";

export const API_ENDPOINTS = {
  health: "/api/health",
  info: "/api/info",
  sendLink: "/api/send-link",
  verify: "/api/verify",
} as const;

export const GATEWAY_CONFIG = {
  node1: {
    id: "node1" as const,
    priority: 1,
    label: "Server Node 01",
    tierLabel: "Gateway Utama",
    baseUrl: "https://api.theresav.eu",
    sendPath: "/api/premium/alightmotion/send",
    verifyPath: "/api/premium/alightmotion/verify",
    healthPath: "/endpoints",
  },
  node2: {
    id: "node2" as const,
    priority: 2,
    label: "Server Node 02",
    tierLabel: "Cadangan #1",
    baseUrl: "https://api.kyzzz.xyz",
    sendPath: "/api/premium/amprem",
    verifyPath: "/api/premium/amprem-verif",
    healthPath: "/openapi.json",
  },
  node3: {
    id: "node3" as const,
    priority: 3,
    label: "Server Node 03",
    tierLabel: "Cadangan #2",
    baseUrl: API_BASE_URL,
    sendPath: API_ENDPOINTS.sendLink,
    verifyPath: API_ENDPOINTS.verify,
    healthPath: API_ENDPOINTS.health,
  },
} as const;

export type GatewayId = keyof typeof GATEWAY_CONFIG;

export const GATEWAY_IDS: readonly GatewayId[] = ["node1", "node2", "node3"] as const;

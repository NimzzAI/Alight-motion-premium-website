import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import type { TestimonialRecord } from "@/lib/testimonials.functions";

export type CanvasTheme = "emerald" | "aurora" | "blueprint" | "alabaster";

type ThemePalette = {
  label: string;
  bgStart: string;
  bgEnd: string;
  glowA: string;
  glowB: string;
  grid: string;
  surface: string;
  surfaceHighlight: string;
  border: string;
  borderStrong: string;
  textPrimary: string;
  textMuted: string;
  accent: string;
  accentSecondary: string;
  accentSoft: string;
  success: string;
  successSoft: string;
  gold: string;
  censorBar: string;
};

const THEMES: Record<CanvasTheme, ThemePalette> = {
  emerald: {
    label: "Emerald Obsidian",
    bgStart: "#090d12",
    bgEnd: "#0f1720",
    glowA: "rgba(16, 229, 160, 0.22)",
    glowB: "rgba(56, 189, 248, 0.14)",
    grid: "rgba(255, 255, 255, 0.036)",
    surface: "rgba(255, 255, 255, 0.042)",
    surfaceHighlight: "rgba(16, 229, 160, 0.08)",
    border: "rgba(255, 255, 255, 0.11)",
    borderStrong: "rgba(16, 229, 160, 0.42)",
    textPrimary: "#f8fafc",
    textMuted: "#9aa8ba",
    accent: "#10e5a0",
    accentSecondary: "#38bdf8",
    accentSoft: "rgba(16, 229, 160, 0.16)",
    success: "#34d399",
    successSoft: "rgba(52, 211, 153, 0.18)",
    gold: "#fbbf24",
    censorBar: "rgba(16, 229, 160, 0.24)",
  },
  aurora: {
    label: "Midnight Aurora",
    bgStart: "#07101f",
    bgEnd: "#0d1f33",
    glowA: "rgba(56, 189, 248, 0.24)",
    glowB: "rgba(16, 229, 160, 0.16)",
    grid: "rgba(148, 197, 253, 0.05)",
    surface: "rgba(15, 31, 51, 0.72)",
    surfaceHighlight: "rgba(56, 189, 248, 0.1)",
    border: "rgba(148, 197, 253, 0.18)",
    borderStrong: "rgba(56, 189, 248, 0.48)",
    textPrimary: "#f0f9ff",
    textMuted: "#93c5fd",
    accent: "#38bdf8",
    accentSecondary: "#2dd4bf",
    accentSoft: "rgba(56, 189, 248, 0.18)",
    success: "#34d399",
    successSoft: "rgba(52, 211, 153, 0.18)",
    gold: "#fcd34d",
    censorBar: "rgba(56, 189, 248, 0.26)",
  },
  blueprint: {
    label: "Cobalt Blueprint",
    bgStart: "#0b1630",
    bgEnd: "#102347",
    glowA: "rgba(96, 165, 250, 0.22)",
    glowB: "rgba(16, 229, 160, 0.12)",
    grid: "rgba(147, 197, 253, 0.065)",
    surface: "rgba(17, 36, 74, 0.78)",
    surfaceHighlight: "rgba(96, 165, 250, 0.12)",
    border: "rgba(147, 197, 253, 0.22)",
    borderStrong: "rgba(96, 165, 250, 0.48)",
    textPrimary: "#eff6ff",
    textMuted: "#93c5fd",
    accent: "#60a5fa",
    accentSecondary: "#34d399",
    accentSoft: "rgba(96, 165, 250, 0.2)",
    success: "#34d399",
    successSoft: "rgba(52, 211, 153, 0.18)",
    gold: "#fbbf24",
    censorBar: "rgba(96, 165, 250, 0.26)",
  },
  alabaster: {
    label: "Studio Light",
    bgStart: "#f8fafc",
    bgEnd: "#eef4f2",
    glowA: "rgba(13, 148, 102, 0.12)",
    glowB: "rgba(2, 132, 199, 0.09)",
    grid: "rgba(15, 23, 42, 0.042)",
    surface: "#ffffff",
    surfaceHighlight: "rgba(13, 148, 102, 0.06)",
    border: "rgba(15, 23, 42, 0.12)",
    borderStrong: "rgba(13, 148, 102, 0.4)",
    textPrimary: "#0f172a",
    textMuted: "#475569",
    accent: "#0d9466",
    accentSecondary: "#0284c7",
    accentSoft: "rgba(13, 148, 102, 0.12)",
    success: "#059669",
    successSoft: "rgba(5, 150, 105, 0.13)",
    gold: "#d97706",
    censorBar: "rgba(13, 148, 102, 0.14)",
  },
};

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawDiamond(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  fill: string,
  stroke?: string,
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = fill;
  ctx.fillRect(-size / 2, -size / 2, size, size);
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(-size / 2, -size / 2, size, size);
  }
  ctx.restore();
}

function drawCornerBrackets(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  len: number,
  color: string,
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.lineCap = "square";

  // Top-left
  ctx.beginPath();
  ctx.moveTo(x, y + len);
  ctx.lineTo(x, y);
  ctx.lineTo(x + len, y);
  ctx.stroke();

  // Top-right
  ctx.beginPath();
  ctx.moveTo(x + w - len, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, y + len);
  ctx.stroke();

  // Bottom-left
  ctx.beginPath();
  ctx.moveTo(x, y + h - len);
  ctx.lineTo(x, y + h);
  ctx.lineTo(x + len, y + h);
  ctx.stroke();

  // Bottom-right
  ctx.beginPath();
  ctx.moveTo(x + w - len, y + h);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x + w, y + h - len);
  ctx.stroke();

  ctx.restore();
}

function formatWibTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Baru saja";
  return (
    date.toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Jakarta",
    }) + " WIB"
  );
}

function drawRedactedValue(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  theme: ThemePalette,
  strictCensor: boolean,
) {
  ctx.font = "600 18px 'JetBrains Mono', monospace";
  ctx.fillStyle = theme.textPrimary;

  const bulletStart = text.indexOf("•");
  const bulletEnd = text.lastIndexOf("•");

  if (!strictCensor || bulletStart === -1) {
    if (bulletStart !== -1 && bulletEnd >= bulletStart) {
      const prefixWidth = ctx.measureText(text.slice(0, bulletStart)).width;
      const maskWidth = ctx.measureText(text.slice(bulletStart, bulletEnd + 1)).width;
      ctx.save();
      ctx.fillStyle = theme.censorBar;
      drawRoundedRect(ctx, x + prefixWidth - 3, y - 17, maskWidth + 6, 23, 5);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = theme.textPrimary;
    ctx.fillText(text, x, y);
    return;
  }

  const prefix = text.slice(0, bulletStart);
  const suffix = text.slice(bulletEnd + 1);
  ctx.fillText(prefix, x, y);
  const prefixWidth = ctx.measureText(prefix).width;
  const blockWidth = Math.max(82, ctx.measureText(text.slice(bulletStart, bulletEnd + 1)).width);

  ctx.save();
  ctx.fillStyle = theme.accentSoft;
  drawRoundedRect(ctx, x + prefixWidth + 3, y - 16, blockWidth - 6, 20, 5);
  ctx.fill();
  ctx.strokeStyle = theme.accent;
  ctx.lineWidth = 1;
  drawRoundedRect(ctx, x + prefixWidth + 3, y - 16, blockWidth - 6, 20, 5);
  ctx.stroke();
  ctx.restore();

  ctx.font = "700 10px 'JetBrains Mono', monospace";
  ctx.fillStyle = theme.accent;
  ctx.fillText("SENSOR", x + prefixWidth + 18, y - 2);

  ctx.font = "600 18px 'JetBrains Mono', monospace";
  ctx.fillStyle = theme.textPrimary;
  ctx.fillText(suffix, x + prefixWidth + blockWidth + 2, y);
}

export function renderTestimonialToCanvas(
  canvas: HTMLCanvasElement,
  record: TestimonialRecord,
  themeKey: CanvasTheme = "emerald",
  strictCensor = false,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const width = 1080;
  const height = 620;
  const dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 2;

  if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
    canvas.width = width * dpr;
    canvas.height = height * dpr;
  }

  ctx.save();
  ctx.scale(dpr, dpr);

  const t = THEMES[themeKey] ?? THEMES.emerald;

  // 1. Rich Multi-Layer Studio Background
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, t.bgStart);
  bgGrad.addColorStop(1, t.bgEnd);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Ambient Radial Emerald & Cyan Glows
  const glow1 = ctx.createRadialGradient(width * 0.84, height * 0.16, 12, width * 0.84, height * 0.16, 390);
  glow1.addColorStop(0, t.glowA);
  glow1.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, width, height);

  const glow2 = ctx.createRadialGradient(width * 0.14, height * 0.88, 12, width * 0.14, height * 0.88, 340);
  glow2.addColorStop(0, t.glowB);
  glow2.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, width, height);

  // 2. Architectural Drafting Grid
  ctx.strokeStyle = t.grid;
  ctx.lineWidth = 1;
  for (let gx = 0; gx < width; gx += 36) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, height);
    ctx.stroke();
  }
  for (let gy = 0; gy < height; gy += 36) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(width, gy);
    ctx.stroke();
  }

  // 3. Decorative Cubic-Bezier Motion Curves + Keyframe Diamonds in Background
  ctx.save();
  const curveGrad = ctx.createLinearGradient(0, 0, width, height);
  curveGrad.addColorStop(0, t.accent);
  curveGrad.addColorStop(1, t.accentSecondary);
  ctx.strokeStyle = curveGrad;
  ctx.globalAlpha = 0.24;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(24, 520);
  ctx.bezierCurveTo(280, 505, 420, 120, 740, 150);
  ctx.bezierCurveTo(910, 165, 980, 290, 1056, 86);
  ctx.stroke();

  ctx.setLineDash([5, 7]);
  ctx.globalAlpha = 0.16;
  ctx.beginPath();
  ctx.moveTo(24, 558);
  ctx.bezierCurveTo(320, 540, 480, 190, 820, 200);
  ctx.bezierCurveTo(940, 205, 1000, 320, 1056, 140);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // Orbital rings top-right
  ctx.save();
  ctx.strokeStyle = t.accent;
  ctx.globalAlpha = 0.14;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(960, 108, 92, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([4, 6]);
  ctx.beginPath();
  ctx.arc(960, 108, 134, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // 4. Outer Luxury Double Frame + Corner Registration Brackets
  ctx.strokeStyle = t.border;
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, 22, 22, width - 44, height - 44, 20);
  ctx.stroke();

  // Top Accent Gradient Bar
  const topBarGrad = ctx.createLinearGradient(44, 22, width - 44, 22);
  topBarGrad.addColorStop(0, "rgba(0,0,0,0)");
  topBarGrad.addColorStop(0.25, t.accent);
  topBarGrad.addColorStop(0.75, t.accentSecondary);
  topBarGrad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = topBarGrad;
  ctx.fillRect(44, 21, width - 88, 2.5);

  drawCornerBrackets(ctx, 34, 34, width - 68, height - 68, 18, t.borderStrong);

  // 5. Header Emblem & Title
  ctx.fillStyle = t.accentSoft;
  drawRoundedRect(ctx, 52, 52, 50, 50, 13);
  ctx.fill();
  ctx.strokeStyle = t.borderStrong;
  ctx.lineWidth = 1.4;
  drawRoundedRect(ctx, 52, 52, 50, 50, 13);
  ctx.stroke();

  // Geometric Pro Shield + Check inside Emblem
  ctx.strokeStyle = t.accent;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(77, 63);
  ctx.lineTo(89, 68);
  ctx.lineTo(89, 78);
  ctx.quadraticCurveTo(89, 87, 77, 92);
  ctx.quadraticCurveTo(65, 87, 65, 78);
  ctx.lineTo(65, 68);
  ctx.closePath();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(72, 77.5);
  ctx.lineTo(75.5, 81);
  ctx.lineTo(83, 73);
  ctx.stroke();

  ctx.fillStyle = t.textPrimary;
  ctx.font = "700 22px 'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("ALIGHT MOTION PREMIUM CREATOR", 118, 73);

  ctx.fillStyle = t.textMuted;
  ctx.font = "500 12.5px 'JetBrains Mono', monospace";
  ctx.fillText(`SERTIFIKAT AKTIVASI REAL-TIME  ·  REF #${record.id}`, 118, 95);

  // Top-Right VIP Status Pill
  const badgeW = 204;
  const badgeH = 40;
  const badgeX = width - 52 - badgeW;
  const badgeY = 56;
  ctx.fillStyle = t.successSoft;
  drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 10);
  ctx.fill();
  ctx.strokeStyle = t.success;
  ctx.lineWidth = 1.3;
  drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 10);
  ctx.stroke();

  ctx.fillStyle = t.success;
  ctx.beginPath();
  ctx.arc(badgeX + 20, badgeY + 20, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = "700 13px 'JetBrains Mono', monospace";
  ctx.fillText("PRO VIP AKTIF", badgeX + 35, badgeY + 24.5);

  // Decorative Keyframe Timeline Divider below Header
  ctx.strokeStyle = t.border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(52, 122);
  ctx.lineTo(width - 52, 122);
  ctx.stroke();
  drawDiamond(ctx, 180, 122, 8, t.accent);
  drawDiamond(ctx, 540, 122, 7, t.accentSecondary);
  drawDiamond(ctx, 900, 122, 8, t.gold);

  // 6. Left Column: Redacted Identity Cards
  ctx.fillStyle = t.accent;
  ctx.font = "600 11.5px 'JetBrains Mono', monospace";
  ctx.fillText("◆  IDENTITAS PENGGUNA (SENSOR PRIVASI OTOMATIS)", 52, 154);

  const userFields = [
    { label: "EMAIL AKUN TERVERIFIKASI", value: record.maskedEmail, tag: "PRIVACY MASKED" },
    { label: "NOMOR ORDER LISENSI (GPA)", value: record.maskedOrderId, tag: "ORDER REDACTED" },
    { label: "USER IDENTIFIER (UID)", value: record.maskedUid, tag: "UID PROTECTED" },
  ];

  userFields.forEach((field, idx) => {
    const cardY = 170 + idx * 102;
    const cardW = 486;
    const cardH = 86;

    ctx.fillStyle = t.surface;
    drawRoundedRect(ctx, 52, cardY, cardW, cardH, 14);
    ctx.fill();
    ctx.strokeStyle = t.border;
    ctx.lineWidth = 1.1;
    drawRoundedRect(ctx, 52, cardY, cardW, cardH, 14);
    ctx.stroke();

    // Subtle left emerald accent strip
    ctx.fillStyle = idx === 0 ? t.accent : idx === 1 ? t.accentSecondary : t.gold;
    drawRoundedRect(ctx, 52, cardY + 14, 3.5, cardH - 28, 2);
    ctx.fill();

    ctx.fillStyle = t.textMuted;
    ctx.font = "500 11px 'JetBrains Mono', monospace";
    ctx.fillText(field.label, 70, cardY + 29);

    ctx.fillStyle = t.accent;
    ctx.font = "600 10px 'JetBrains Mono', monospace";
    const tagW = ctx.measureText(field.tag).width;
    ctx.fillText(field.tag, 52 + cardW - tagW - 18, cardY + 29);

    drawRedactedValue(ctx, field.value, 70, cardY + 62, t, strictCensor);
  });

  // 7. Right Column: VIP License Certificate Panel
  const rightX = 562;
  const rightW = width - rightX - 52;

  ctx.fillStyle = t.accent;
  ctx.font = "600 11.5px 'JetBrains Mono', monospace";
  ctx.fillText("◆  RINCIAN LISENSI & KEANGGOTAAN VIP", rightX, 154);

  ctx.fillStyle = t.surface;
  drawRoundedRect(ctx, rightX, 170, rightW, 290, 14);
  ctx.fill();
  ctx.strokeStyle = t.borderStrong;
  ctx.lineWidth = 1.2;
  drawRoundedRect(ctx, rightX, 170, rightW, 290, 14);
  ctx.stroke();

  // Inner highlight header band inside License Card
  ctx.fillStyle = t.surfaceHighlight;
  drawRoundedRect(ctx, rightX + 1, 171, rightW - 2, 78, 13);
  ctx.fill();

  ctx.fillStyle = t.gold;
  ctx.font = "700 11px 'JetBrains Mono', monospace";
  ctx.fillText("★  PAKET PREMIUM AKTIF", rightX + 24, 199);

  ctx.fillStyle = t.textPrimary;
  ctx.font = "700 22px 'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(record.plan, rightX + 24, 230);

  // Geometric Verified Stamp Crest (Top-right inside License Card)
  ctx.save();
  ctx.strokeStyle = t.accent;
  ctx.globalAlpha = 0.65;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(rightX + rightW - 44, 210, 22, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.arc(rightX + rightW - 44, 210, 16, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = t.accent;
  ctx.font = "700 9px 'JetBrains Mono', monospace";
  ctx.fillText("PRO", rightX + rightW - 53, 213);
  ctx.restore();

  const specs = [
    { label: "TIPE LISENSI", val: record.licenseType, highlight: false },
    { label: "DURASI PAKET", val: record.duration, highlight: true },
    { label: "KODE PRODUK", val: record.productId, highlight: false },
    { label: "BERLAKU HINGGA", val: record.validUntil, highlight: true },
  ];

  specs.forEach((sp, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const sx = rightX + 24 + col * 218;
    const sy = 282 + row * 72;

    ctx.fillStyle = t.textMuted;
    ctx.font = "500 10.5px 'JetBrains Mono', monospace";
    ctx.fillText(sp.label, sx, sy);

    ctx.fillStyle = sp.highlight ? t.accent : t.textPrimary;
    ctx.font = "600 14.5px 'JetBrains Mono', monospace";
    ctx.fillText(sp.val, sx, sy + 24);
  });

  // Decorative Verification Barcode Strip at bottom of License Card
  const barY = 420;
  ctx.strokeStyle = t.border;
  ctx.beginPath();
  ctx.moveTo(rightX + 24, barY - 12);
  ctx.lineTo(rightX + rightW - 24, barY - 12);
  ctx.stroke();

  const pattern = [2, 1, 3, 1, 2, 2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2, 1, 2, 2, 1, 3, 1, 2];
  let bx = rightX + 24;
  ctx.fillStyle = t.textMuted;
  ctx.globalAlpha = 0.55;
  for (const wBar of pattern) {
    ctx.fillRect(bx, barY, wBar * 1.6, 22);
    bx += wBar * 1.6 + 3.2;
  }
  ctx.globalAlpha = 1;

  ctx.fillStyle = t.textMuted;
  ctx.font = "600 10.5px 'JetBrains Mono', monospace";
  const sigText = "ZERO-PASSWORD · VERIFIED";
  const sigW = ctx.measureText(sigText).width;
  ctx.fillText(sigText, rightX + rightW - 24 - sigW, barY + 15);

  // 8. Footer Telemetry Bar
  ctx.strokeStyle = t.border;
  ctx.beginPath();
  ctx.moveTo(52, 496);
  ctx.lineTo(width - 52, 496);
  ctx.stroke();

  ctx.fillStyle = t.textPrimary;
  ctx.font = "600 13px 'JetBrains Mono', monospace";
  ctx.fillText(`WAKTU AKTIVASI: ${formatWibTime(record.activatedAt)}`, 52, 534);

  ctx.fillStyle = t.textMuted;
  ctx.font = "500 11.5px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(
    "Seluruh data sensitif pengguna disensor otomatis demi keamanan & privasi akun.",
    52,
    558,
  );

  // Verified Seal Pill Bottom Right
  const sealText = "✦  TERVERIFIKASI STUDIO NIMZZ";
  ctx.font = "700 11.5px 'JetBrains Mono', monospace";
  const sealW = ctx.measureText(sealText).width + 32;
  ctx.fillStyle = t.accentSoft;
  drawRoundedRect(ctx, width - 52 - sealW, 520, sealW, 34, 9);
  ctx.fill();
  ctx.strokeStyle = t.borderStrong;
  ctx.lineWidth = 1;
  drawRoundedRect(ctx, width - 52 - sealW, 520, sealW, 34, 9);
  ctx.stroke();
  ctx.fillStyle = t.accent;
  ctx.fillText(sealText, width - 52 - sealW + 16, 541);

  ctx.restore();
}

export function MiniTestimonialCanvas({
  record,
  theme = "emerald",
  strictCensor = false,
  className = "",
}: {
  record: TestimonialRecord;
  theme?: CanvasTheme;
  strictCensor?: boolean;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const node = canvasRef.current;
    if (!node) return;
    renderTestimonialToCanvas(node, record, theme, strictCensor);
  }, [record, theme, strictCensor]);

  return (
    <canvas
      ref={canvasRef}
      aria-label={`Kartu canvas testimoni aktivasi ${record.maskedEmail}`}
      className={`block h-auto w-full rounded-xl border border-border shadow-soft ${className}`}
    />
  );
}

export function TestimonialCanvasStudio({
  record,
  defaultTheme = "emerald",
}: {
  record: TestimonialRecord;
  defaultTheme?: CanvasTheme;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [theme, setTheme] = useState<CanvasTheme>(defaultTheme);
  const [strictCensor, setStrictCensor] = useState(false);

  const redraw = useCallback(() => {
    const node = canvasRef.current;
    if (!node) return;
    renderTestimonialToCanvas(node, record, theme, strictCensor);
  }, [record, theme, strictCensor]);

  useEffect(() => {
    redraw();
  }, [redraw]);

  function handleDownloadPng() {
    const node = canvasRef.current;
    if (!node) return;
    try {
      const dataUrl = node.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `bukti-am-pro-${record.id.toLowerCase()}.png`;
      link.href = dataUrl;
      link.click();
      toast.success("Sertifikat Canvas HD (PNG) berhasil diunduh.");
    } catch {
      toast.error("Gagal mengunduh gambar Canvas.");
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Theme Selector */}
        <div className="flex flex-wrap items-center gap-1 rounded-xl border border-border bg-surface p-1">
          {(Object.keys(THEMES) as CanvasTheme[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setTheme(key)}
              className={`motion-press rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                theme === key
                  ? "bg-primary text-primary-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {THEMES[key].label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setStrictCensor((v) => !v)}
            className={`motion-press inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
              strictCensor
                ? "border-primary/50 bg-primary/15 text-primary"
                : "border-border bg-card text-muted-foreground hover:text-foreground"
            }`}
          >
            <i
              className={`fa-solid ${strictCensor ? "fa-eye-slash" : "fa-shield-halved"} text-xs`}
              aria-hidden="true"
            />
            <span>{strictCensor ? "Sensor Blok Penuh: Aktif" : "Mode Sensor Standar"}</span>
          </button>

          <Button
            type="button"
            size="sm"
            onClick={handleDownloadPng}
            className="motion-press gap-2 rounded-xl"
          >
            <i className="fa-solid fa-download text-xs" aria-hidden="true" />
            <span>Unduh PNG HD</span>
          </Button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-primary/25 bg-card p-2 shadow-lift sm:p-3">
        <canvas
          ref={canvasRef}
          aria-label={`Canvas bukti aktivasi Alight Motion Pro untuk ${record.maskedEmail}`}
          className="block h-auto w-full rounded-xl"
        />
      </div>
    </div>
  );
}

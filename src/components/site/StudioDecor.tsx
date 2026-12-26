import type { ReactNode } from "react";

/**
 * Architectural registration marks (L-shaped drafting ticks) for framing premium studio cards.
 */
export function CornerBrackets({ className = "text-primary/35" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      <svg className="absolute top-2.5 left-2.5 h-3.5 w-3.5" viewBox="0 0 14 14" fill="none">
        <path d="M1 13V1H13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
      </svg>
      <svg className="absolute top-2.5 right-2.5 h-3.5 w-3.5" viewBox="0 0 14 14" fill="none">
        <path d="M13 13V1H1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
      </svg>
      <svg className="absolute bottom-2.5 left-2.5 h-3.5 w-3.5" viewBox="0 0 14 14" fill="none">
        <path d="M1 1V13H13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
      </svg>
      <svg className="absolute right-2.5 bottom-2.5 h-3.5 w-3.5" viewBox="0 0 14 14" fill="none">
        <path d="M13 1V13H1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
      </svg>
    </div>
  );
}

/**
 * Hero ambient SVG geometry inspired by motion-graphics cubic-bezier graphs & drafting grids.
 */
export function HeroAmbientBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] overflow-hidden"
      aria-hidden="true"
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 620"
        fill="none"
        preserveAspectRatio="xMidYMin slice"
      >
        <defs>
          <radialGradient id="studioRadialPrimary" cx="76%" cy="22%" r="48%">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.13" />
            <stop offset="55%" stopColor="var(--emerald-signal)" stopOpacity="0.05" />
            <stop offset="100%" stopColor="var(--background)" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="studioRadialLeft" cx="14%" cy="18%" r="40%">
            <stop offset="0%" stopColor="var(--emerald-signal)" stopOpacity="0.09" />
            <stop offset="100%" stopColor="var(--background)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="bezierStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0" />
            <stop offset="30%" stopColor="var(--primary)" stopOpacity="0.34" />
            <stop offset="70%" stopColor="var(--emerald-signal)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="var(--emerald-signal)" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="1440" height="620" fill="url(#studioRadialPrimary)" />
        <rect width="1440" height="620" fill="url(#studioRadialLeft)" />

        {/* Editorial motion-curve splines */}
        <path
          d="M-60 465 C 210 460, 320 190, 620 210 C 900 228, 1020 430, 1500 130"
          stroke="url(#bezierStroke)"
          strokeWidth="1.5"
        />
        <path
          d="M-40 520 C 260 510, 410 250, 740 270 C 1020 288, 1140 460, 1480 210"
          stroke="var(--primary)"
          strokeOpacity="0.14"
          strokeWidth="1"
          strokeDasharray="6 8"
          className="animate-dash-flow"
        />

        {/* Bezier Tangent Handle + Keyframe Diamond Nodes */}
        <g stroke="var(--primary)" strokeOpacity="0.28" strokeWidth="1">
          <line x1="620" y1="210" x2="465" y2="200" />
          <line x1="620" y1="210" x2="775" y2="220" />
          <circle cx="465" cy="200" r="3.5" fill="var(--background)" />
          <circle cx="775" cy="220" r="3.5" fill="var(--background)" />
        </g>

        {/* Keyframe Diamonds */}
        <g transform="translate(620 210) rotate(45)">
          <rect
            x="-6"
            y="-6"
            width="12"
            height="12"
            rx="1.5"
            fill="var(--card)"
            stroke="var(--primary)"
            strokeWidth="1.6"
          />
          <rect x="-2.5" y="-2.5" width="5" height="5" fill="var(--primary)" />
        </g>
        <g transform="translate(1168 308) rotate(45)">
          <rect
            x="-5.5"
            y="-5.5"
            width="11"
            height="11"
            rx="1.5"
            fill="var(--card)"
            stroke="var(--emerald-signal)"
            strokeWidth="1.5"
          />
        </g>
        <g transform="translate(215 398) rotate(45)">
          <rect
            x="-4.5"
            y="-4.5"
            width="9"
            height="9"
            rx="1.5"
            fill="var(--card)"
            stroke="var(--primary)"
            strokeOpacity="0.55"
            strokeWidth="1.3"
          />
        </g>

        {/* Concentric Orbital Studio Ring (Top Right) */}
        <circle
          cx="1210"
          cy="145"
          r="155"
          stroke="var(--primary)"
          strokeOpacity="0.09"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle
          cx="1210"
          cy="145"
          r="230"
          stroke="var(--emerald-signal)"
          strokeOpacity="0.08"
          strokeWidth="1"
        />

        {/* Registration Crosshairs */}
        {(
          [
            [92, 92],
            [1348, 92],
            [92, 510],
            [1348, 510],
          ] as const
        ).map(([cx, cy]) => (
          <g key={`${cx}-${cy}`} stroke="var(--foreground)" strokeOpacity="0.16" strokeWidth="1">
            <line x1={cx - 7} y1={cy} x2={cx + 7} y2={cy} />
            <line x1={cx} y1={cy - 7} x2={cx} y2={cy + 7} />
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Expressive keyframe curve underline for hero headline emphasis.
 */
export function BezierAccentUnderline({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`pointer-events-none block h-3 w-full ${className}`}
      viewBox="0 0 260 14"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M3 10.5 C 62 3.5, 195 2.5, 257 9.5"
        stroke="var(--emerald-signal)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M16 12 C 88 7.5, 178 6.5, 244 11.5"
        stroke="var(--primary)"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Editorial SVG Timeline Ruler Divider separating major landing sections.
 */
export function KeyframeDivider({ label }: { label?: string }) {
  return (
    <div className="container-page" aria-hidden="true">
      <div className="relative flex items-center gap-3 py-1">
        <svg className="h-5 flex-1 text-border" viewBox="0 0 600 20" fill="none" preserveAspectRatio="none">
          <line x1="0" y1="10" x2="600" y2="10" stroke="currentColor" strokeWidth="1" />
          {[40, 120, 200, 280, 360, 440, 520].map((x) => (
            <line key={x} x1={x} y1="6" x2={x} y2="14" stroke="currentColor" strokeWidth="1" />
          ))}
        </svg>

        <div className="flex shrink-0 items-center gap-2 rounded-full border border-border bg-card px-3 py-1 shadow-2xs">
          <svg className="h-3 w-3 text-primary" viewBox="0 0 12 12" fill="none">
            <rect
              x="6"
              y="1"
              width="7"
              height="7"
              rx="1"
              transform="rotate(45 6 1)"
              fill="currentColor"
            />
          </svg>
          {label && (
            <span className="font-mono text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
              {label}
            </span>
          )}
        </div>

        <svg className="h-5 flex-1 text-border" viewBox="0 0 600 20" fill="none" preserveAspectRatio="none">
          <line x1="0" y1="10" x2="600" y2="10" stroke="currentColor" strokeWidth="1" />
          {[80, 160, 240, 320, 400, 480, 560].map((x) => (
            <line key={x} x1={x} y1="6" x2={x} y2="14" stroke="currentColor" strokeWidth="1" />
          ))}
        </svg>
      </div>
    </div>
  );
}

/**
 * Framed Alight Motion Studio Preview Stage for the Hero showcase.
 */
export function MotionStageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
      {/* Decorative offset SVG drafting sheet behind main card */}
      <div
        className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl border border-dashed border-primary/25 bg-surface/50"
        aria-hidden="true"
      />

      {/* Main Studio Frame */}
      <div className="animate-float-subtle relative overflow-hidden rounded-2xl border border-border bg-card shadow-lift">
        {/* Top Motion Editor Toolbar Chrome */}
        <div className="flex items-center justify-between border-b border-border bg-surface/85 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-destructive/75" />
              <span className="h-2.5 w-2.5 rounded-full bg-warning/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-success/80" />
            </span>
            <span className="ml-1.5 font-mono text-[11px] font-medium text-muted-foreground">
              am-pro-studio.amproj
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-success/30 bg-success/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-success">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              PRO ACTIVE
            </span>
          </div>
        </div>

        {/* Media Slot with Subtle Corner Registration Marks */}
        <div className="relative overflow-hidden bg-surface">
          {children}
          <CornerBrackets className="text-white/60" />
        </div>

        {/* Bottom Interactive-Look SVG Keyframe Timeline Strip */}
        <div className="border-t border-border bg-card px-4 py-3">
          <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground tabular-nums">
            <span className="flex items-center gap-1.5 font-semibold text-foreground">
              <svg className="h-3 w-3 text-primary" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M3 2.2L10 6L3 9.8V2.2Z" fill="currentColor" />
              </svg>
              00:01:24:18
            </span>
            <span>60 FPS · 4K NO WATERMARK</span>
          </div>

          <svg
            className="mt-2 h-7 w-full"
            viewBox="0 0 420 28"
            fill="none"
            aria-hidden="true"
          >
            {/* Ruler ticks */}
            {Array.from({ length: 29 }).map((_, idx) => {
              const x = 6 + idx * 14.5;
              const tall = idx % 4 === 0;
              return (
                <line
                  key={idx}
                  x1={x}
                  y1={tall ? 2 : 5}
                  x2={x}
                  y2={9}
                  stroke="var(--border)"
                  strokeWidth="1"
                />
              );
            })}
            {/* Track bar */}
            <rect x="6" y="14" width="408" height="8" rx="4" fill="var(--surface)" />
            <rect x="44" y="14" width="248" height="8" rx="4" fill="var(--primary)" fillOpacity="0.18" />
            <rect x="44" y="14" width="166" height="8" rx="4" fill="var(--emerald-signal)" fillOpacity="0.32" />

            {/* Keyframe diamonds */}
            {[44, 148, 210, 292].map((kx, idx) => (
              <g key={kx} transform={`translate(${kx} 18) rotate(45)`}>
                <rect
                  x="-4"
                  y="-4"
                  width="8"
                  height="8"
                  rx="1"
                  fill={idx === 2 ? "var(--emerald-signal)" : "var(--card)"}
                  stroke={idx === 2 ? "var(--emerald-signal)" : "var(--primary)"}
                  strokeWidth="1.5"
                />
              </g>
            ))}

            {/* Playhead needle */}
            <line x1="210" y1="0" x2="210" y2="28" stroke="var(--primary)" strokeWidth="1.5" />
            <path d="M205 0H215L210 6L205 0Z" fill="var(--primary)" />
          </svg>
        </div>
      </div>

      {/* Floating Bezier Easing Graph Card (Bottom-Left) */}
      <div
        className="animate-float-chip pointer-events-none absolute -bottom-4 -left-3 hidden rounded-xl border border-border bg-card/95 p-3 shadow-lift backdrop-blur-md sm:block"
        style={{ animationDelay: "400ms" }}
        aria-hidden="true"
      >
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-[10px] font-semibold text-foreground">EASE CURVE</span>
          <span className="font-mono text-[10px] text-emerald-signal">1 YEAR VIP</span>
        </div>
        <svg className="mt-1.5 h-11 w-28" viewBox="0 0 112 44" fill="none">
          <rect x="1" y="1" width="110" height="42" rx="6" fill="var(--surface)" stroke="var(--border)" />
          <path d="M12 34 C 36 34, 42 10, 100 10" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" />
          <line x1="12" y1="34" x2="40" y2="34" stroke="var(--emerald-signal)" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="100" y1="10" x2="66" y2="10" stroke="var(--emerald-signal)" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="40" cy="34" r="2.5" fill="var(--emerald-signal)" />
          <circle cx="66" cy="10" r="2.5" fill="var(--emerald-signal)" />
          <rect x="9" y="31" width="6" height="6" rx="1" fill="var(--primary)" />
          <rect x="97" y="7" width="6" height="6" rx="1" fill="var(--primary)" />
        </svg>
      </div>

      {/* Floating 3-Gateway Failover Badge (Top-Right) */}
      <div
        className="animate-float-chip pointer-events-none absolute -top-4 -right-2 hidden items-center gap-2 rounded-xl border border-border bg-card/95 px-3 py-2 shadow-lift backdrop-blur-md sm:flex"
        aria-hidden="true"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-pulse-ring absolute inset-0 rounded-full bg-success" />
          <span className="relative h-2.5 w-2.5 rounded-full bg-success" />
        </span>
        <div>
          <p className="font-mono text-[10px] font-semibold text-foreground leading-none">
            3-TIER GATEWAY
          </p>
          <p className="mt-0.5 font-mono text-[9px] text-muted-foreground leading-none">
            Auto-Failover Ready
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Architectural blueprint ornament placed subtly inside Subpage headers.
 */
export function SubpageHeaderDecor() {
  return (
    <svg
      className="pointer-events-none absolute top-0 right-0 h-full w-72 text-primary opacity-45 sm:w-96"
      viewBox="0 0 380 180"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="subpageCurve" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0" />
          <stop offset="50%" stopColor="var(--primary)" stopOpacity="0.45" />
          <stop offset="100%" stopColor="var(--emerald-signal)" stopOpacity="0.5" />
        </linearGradient>
      </defs>
      <path d="M40 165 C 125 140, 175 45, 360 28" stroke="url(#subpageCurve)" strokeWidth="1.6" />
      <path
        d="M85 175 C 170 148, 225 75, 375 68"
        stroke="var(--primary)"
        strokeOpacity="0.22"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
      <circle cx="315" cy="48" r="56" stroke="var(--primary)" strokeOpacity="0.14" strokeWidth="1" />
      <circle
        cx="315"
        cy="48"
        r="86"
        stroke="var(--emerald-signal)"
        strokeOpacity="0.12"
        strokeWidth="1"
        strokeDasharray="3 5"
      />
      <g transform="translate(220 84) rotate(45)">
        <rect
          x="-5"
          y="-5"
          width="10"
          height="10"
          rx="1.5"
          fill="var(--card)"
          stroke="var(--primary)"
          strokeWidth="1.5"
        />
      </g>
      <g transform="translate(315 48) rotate(45)">
        <rect
          x="-4"
          y="-4"
          width="8"
          height="8"
          rx="1"
          fill="var(--emerald-signal)"
        />
      </g>
    </svg>
  );
}

/**
 * Geometric Vector Shield Emblem for Privacy / Trust / Security sections.
 */
export function ProShieldEmblem({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <rect width="44" height="44" rx="12" fill="var(--primary)" fillOpacity="0.1" />
      <path
        d="M22 9L32 13.5V21.5C32 27.6 27.7 32.8 22 35C16.3 32.8 12 27.6 12 21.5V13.5L22 9Z"
        fill="var(--card)"
        stroke="var(--primary)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 22L20.6 25.1L27 18.7"
        stroke="var(--emerald-signal)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Geometric Celebration Verified Seal SVG for successful activation.
 */
export function CelebrationSealSvg({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <circle cx="28" cy="28" r="26" stroke="var(--success)" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="28" cy="28" r="20" fill="var(--success)" fillOpacity="0.12" stroke="var(--success)" strokeWidth="1.6" />
      <path
        d="M20.5 28.5L25.5 33.5L36 22.5"
        stroke="var(--success)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g transform="translate(46 11) rotate(45)">
        <rect x="-3" y="-3" width="6" height="6" rx="1" fill="var(--primary)" />
      </g>
      <g transform="translate(10 44) rotate(45)">
        <rect x="-2.5" y="-2.5" width="5" height="5" rx="0.8" fill="var(--emerald-signal)" />
      </g>
    </svg>
  );
}

/**
 * Compact geometric diamond-node icon for section eyebrows.
 */
export function KeyframeDiamondIcon({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <rect
        x="6"
        y="1"
        width="7"
        height="7"
        rx="1.2"
        transform="rotate(45 6 1)"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="6" cy="6" r="1.4" fill="currentColor" />
    </svg>
  );
}

import type { ReactNode } from "react";

export function CornerBrackets(_props: { className?: string }) {
  return null;
}

export function HeroAmbientBackdrop() {
  return null;
}

export function BezierAccentUnderline(_props: { className?: string }) {
  return null;
}

export function KeyframeDivider(_props: { label?: string }) {
  return null;
}

export function SubpageHeaderDecor() {
  return null;
}

export function KeyframeDiamondIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <rect
        x="7"
        y="1.5"
        width="7.7"
        height="7.7"
        rx="1.5"
        transform="rotate(45 7 1.5)"
        fill="currentColor"
      />
    </svg>
  );
}

export function MotionStageFrame({ children }: { children: ReactNode }) {
  return (
    <figure className="ink-photo relative m-0 aspect-[16/10] w-full bg-paper-2">
      {children}
    </figure>
  );
}

export function ProShieldEmblem({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path
        d="M14 3L23 6.8V13.8C23 19.2 19.1 23.6 14 25.2C8.9 23.6 5 19.2 5 13.8V6.8L14 3Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M10.2 14.2L12.8 16.8L18 11.4"
        stroke="var(--color-accent)"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ActivationCelebrationDecor() {
  return null;
}

export function AiStudioCoreIcon({
  className = "h-5 w-5",
  active = false,
}: {
  className?: string;
  active?: boolean;
}) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeOpacity={active ? "1" : "0.8"}
      />
      <rect
        x="12"
        y="7.2"
        width="6.8"
        height="6.8"
        rx="1.2"
        transform="rotate(45 12 7.2)"
        fill="var(--color-accent)"
      />
    </svg>
  );
}

import { useEffect, useRef, type HTMLAttributes, type ReactNode } from "react";

/**
 * 60fps GPU-composited scroll progress hairline (transform: scaleX only).
 */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const el = barRef.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[var(--z-toast)] h-[2px] bg-transparent"
      aria-hidden="true"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-signal"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

interface RevealProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "scale";
}

/**
 * Visible-by-default container (never hides content with opacity: 0 at rest).
 */
export function Reveal({ children, className = "", style, ...rest }: RevealProps) {
  return (
    <div style={style} className={className} {...rest}>
      {children}
    </div>
  );
}

interface SpotlightSurfaceProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  as?: "div" | "article" | "section";
  interactive?: boolean;
}

/**
 * Flat Ink paper well (no mouse spotlight glow or resting shadow).
 */
export function SpotlightSurface({
  children,
  className = "",
  as: Tag = "div",
  interactive = false,
  ...rest
}: SpotlightSurfaceProps) {
  return (
    <Tag
      className={`ink-well ${interactive ? "ink-tile-link" : ""} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function SectionIndex({
  label,
}: {
  index?: string;
  label: string;
  detail?: string | undefined;
}) {
  return <p className="text-sm text-ink-muted">{label}</p>;
}

type PipelineNode = {
  icon: string;
  title: string;
  subtitle: string;
};

const defaultNodes: PipelineNode[] = [
  {
    icon: "fa-solid fa-envelope",
    title: "Email Aktif",
    subtitle: "Input alamat Gmail",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "SSR Redactor",
    subtitle: "Filter PII dan CSRF",
  },
  {
    icon: "fa-solid fa-shuffle",
    title: "Auto-Failover",
    subtitle: "Routing 3 node server",
  },
  {
    icon: "fa-solid fa-paper-plane",
    title: "Magic Link",
    subtitle: "Masuk Inbox atau Spam",
  },
];

export function SignalPipeline({
  nodes = defaultNodes,
  compact = false,
}: {
  nodes?: PipelineNode[];
  compact?: boolean;
}) {
  return (
    <ol
      className={`ink-ruled grid gap-4 ${compact ? "grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-4"}`}
      aria-label="Alur pengiriman link aktivasi"
    >
      {nodes.map((node, idx) => (
        <li key={node.title} className="pt-3 pb-3">
          <div className="flex items-center justify-between gap-2">
            <span className="mono-num text-xs text-ink-muted">0{idx + 1}</span>
            <i className={`${node.icon} text-xs text-signal`} aria-hidden="true" />
          </div>
          <p className="mt-2 text-sm font-semibold text-ink">{node.title}</p>
          <p className="mt-0.5 text-sm text-ink-2">{node.subtitle}</p>
        </li>
      ))}
    </ol>
  );
}

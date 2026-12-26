import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";

import { KeyframeDiamondIcon } from "@/components/site/StudioDecor";

/**
 * Smooth 60fps GPU-composited top scroll progress bar across every page.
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
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] bg-transparent"
      aria-hidden="true"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-primary via-emerald-signal to-cyan-signal transition-opacity duration-300"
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

export function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
  style,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.06,
        rootMargin: "0px 0px -24px 0px",
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenClass = {
    up: "reveal-hidden-up",
    left: "reveal-hidden-left",
    right: "reveal-hidden-right",
    scale: "reveal-hidden-scale",
  }[direction];

  return (
    <div
      ref={ref}
      style={{
        ...style,
        transitionDelay: delay > 0 ? `${delay}ms` : undefined,
      }}
      className={`reveal-base ${visible ? "reveal-visible" : hiddenClass} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

interface SpotlightSurfaceProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  as?: "div" | "article" | "section";
  interactive?: boolean;
}

export function SpotlightSurface({
  children,
  className = "",
  as: Tag = "div",
  interactive = true,
  ...rest
}: SpotlightSurfaceProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const handleMouseMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node) return;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      const rect = node.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      node.style.setProperty("--mouse-x", `${x}px`);
      node.style.setProperty("--mouse-y", `${y}px`);
      rafRef.current = null;
    });
  }, []);

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`spotlight-card rounded-2xl border border-border bg-card shadow-soft ${
        interactive ? "motion-surface" : ""
      } ${className}`}
      {...rest}
    >
      <div className="relative z-10 h-full">{children}</div>
    </Tag>
  );
}

export function SectionIndex({
  index,
  label,
  detail,
}: {
  index: string;
  label: string;
  detail?: string | undefined;
}) {
  return (
    <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-border bg-card/90 px-3 py-1 text-xs text-muted-foreground shadow-2xs">
      <KeyframeDiamondIcon className="h-3 w-3 text-primary" />
      <span className="font-mono text-[11px] font-semibold tracking-wide text-primary tabular-nums">
        {index}
      </span>
      <span aria-hidden="true" className="text-border">
        ·
      </span>
      <span className="font-medium text-foreground">{label}</span>
      {detail && (
        <>
          <span aria-hidden="true" className="text-border">
            ·
          </span>
          <span className="text-[11px]">{detail}</span>
        </>
      )}
    </div>
  );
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
    subtitle: "Filter PII & CSRF",
  },
  {
    icon: "fa-solid fa-shuffle",
    title: "Auto-Failover",
    subtitle: "Routing 3 node server",
  },
  {
    icon: "fa-solid fa-paper-plane",
    title: "Magic Link",
    subtitle: "Masuk Inbox / Spam",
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
    <div
      className={`bg-studio-dots relative overflow-hidden rounded-xl border border-border bg-surface/80 ${
        compact ? "p-4" : "p-5 sm:p-6"
      }`}
      aria-label="Alur pengiriman link aktivasi"
    >
      <div className="grid gap-3.5 sm:grid-cols-4">
        {nodes.map((node, idx) => (
          <div
            key={node.title}
            className="relative flex items-center gap-3 sm:flex-col sm:items-start"
          >
            <div className="flex w-full items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-primary shadow-2xs transition-transform duration-300 hover:scale-105">
                <i className={`${node.icon} text-sm`} aria-hidden="true" />
              </div>
              {idx < nodes.length - 1 && (
                <div
                  className="relative hidden h-[2px] flex-1 overflow-hidden rounded-full bg-border sm:block"
                  aria-hidden="true"
                >
                  <div
                    className="animate-packet absolute inset-y-0 left-0 w-1/2 rounded-full bg-primary"
                    style={{ animationDelay: `${idx * 350}ms` }}
                  />
                </div>
              )}
            </div>
            <div className="min-w-0 flex-1 sm:mt-1.5">
              <p className="truncate text-xs font-semibold text-foreground">{node.title}</p>
              <p className="truncate text-[11px] text-muted-foreground">{node.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

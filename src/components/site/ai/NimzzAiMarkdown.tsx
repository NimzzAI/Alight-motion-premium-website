import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

const ALLOWED_INTERNAL_PATHS = new Set([
  "/",
  "/aktivasi",
  "/testimoni",
  "/panduan",
  "/troubleshooting",
  "/faq",
  "/status",
  "/sistem",
  "/donasi",
  "/kontribusi",
]);

function renderInline(text: string, onNavigate?: () => void): ReactNode[] {
  const tokens: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIdx) {
      tokens.push(<span key={key++}>{text.slice(lastIdx, match.index)}</span>);
    }

    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      tokens.push(
        <strong key={key++} className="font-semibold text-foreground">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      tokens.push(
        <code
          key={key++}
          className="rounded-md border border-border bg-background/80 px-1.5 py-0.5 font-mono text-[11.5px] text-primary"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith("[")) {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (linkMatch) {
        const label = linkMatch[1] ?? "";
        const href = linkMatch[2] ?? "";
        if (ALLOWED_INTERNAL_PATHS.has(href)) {
          tokens.push(
            <Link
              key={key++}
              to={href as "/"}
              onClick={onNavigate}
              className="inline-flex items-center gap-1 rounded-md border border-primary/35 bg-primary/12 px-1.5 py-0.5 text-xs font-semibold text-primary underline-offset-2 hover:bg-primary/20 hover:underline"
            >
              <span>{label}</span>
              <i className="fa-solid fa-arrow-right text-[9px]" aria-hidden="true" />
            </Link>,
          );
        } else if (/^https?:\/\//i.test(href)) {
          tokens.push(
            <a
              key={key++}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline underline-offset-2 hover:opacity-85"
            >
              {label}
            </a>,
          );
        } else {
          tokens.push(<span key={key++}>{label}</span>);
        }
      }
    }

    lastIdx = match.index + token.length;
  }

  if (lastIdx < text.length) {
    tokens.push(<span key={key++}>{text.slice(lastIdx)}</span>);
  }

  return tokens;
}

export function NimzzAiMarkdown({
  content,
  isUser = false,
  onNavigate,
}: {
  content: string;
  isUser?: boolean;
  onNavigate?: () => void;
}) {
  if (isUser) {
    return (
      <div className="space-y-1.5 whitespace-pre-wrap break-words">
        {content}
      </div>
    );
  }

  const lines = content.split("\n");

  return (
    <div className="space-y-1.5 break-words">
      {lines.map((rawLine, idx) => {
        const trimmed = rawLine.trim();
        if (!trimmed) {
          return <div key={idx} className="h-1" aria-hidden="true" />;
        }

        const numbered = /^(\d+)[.)]\s+(.*)$/.exec(trimmed);
        if (numbered) {
          return (
            <div key={idx} className="flex items-start gap-2.5 py-0.5">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-primary/30 bg-primary/12 font-mono text-[10px] font-bold text-primary tabular-nums">
                {numbered[1]}
              </span>
              <p className="min-w-0 flex-1 leading-relaxed">
                {renderInline(numbered[2] ?? "", onNavigate)}
              </p>
            </div>
          );
        }

        const bullet = /^[-•*]\s+(.*)$/.exec(trimmed);
        if (bullet) {
          return (
            <div key={idx} className="flex items-start gap-2 py-0.5">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 rounded-[1px] bg-primary"
                aria-hidden="true"
              />
              <p className="min-w-0 flex-1 leading-relaxed">
                {renderInline(bullet[1] ?? "", onNavigate)}
              </p>
            </div>
          );
        }

        return (
          <p key={idx} className="leading-relaxed">
            {renderInline(trimmed, onNavigate)}
          </p>
        );
      })}
    </div>
  );
}

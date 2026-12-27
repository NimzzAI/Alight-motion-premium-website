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
        <strong key={key++} className="font-semibold text-ink">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      tokens.push(
        <code
          key={key++}
          className="rounded border border-rule bg-paper px-1.5 py-0.5 font-mono text-xs text-ink"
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
              className="ink-link text-xs"
            >
              {label}
            </Link>,
          );
        } else if (/^https?:\/\//i.test(href)) {
          tokens.push(
            <a
              key={key++}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="ink-link"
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
    return <div className="space-y-1.5 whitespace-pre-wrap break-words">{content}</div>;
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
              <span className="mono-num mt-0.5 shrink-0 text-xs font-medium text-signal">
                {numbered[1]}.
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
            <div key={idx} className="flex items-start gap-2.5 py-0.5">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted"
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

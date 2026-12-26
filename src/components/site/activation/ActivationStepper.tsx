import { STEP_META, type Step } from "@/components/site/activation/ActivationHelpers";
import { CornerBrackets } from "@/components/site/StudioDecor";

interface ActivationStepperProps {
  step: Step;
  onSelectStep: (step: Step) => void;
}

export function ActivationStepper({ step, onSelectStep }: ActivationStepperProps) {
  const stepProgress = (step - 1) / 4;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-soft sm:p-5">
      <CornerBrackets className="text-primary/20" />

      <div className="relative z-10 mb-3 flex items-center justify-between text-xs text-muted-foreground">
        <span className="flex items-center gap-2 font-medium text-foreground">
          <svg className="h-3.5 w-3.5 text-primary" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <rect
              x="7"
              y="1"
              width="8.5"
              height="8.5"
              rx="1.5"
              transform="rotate(45 7 1)"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
          <span>Timeline Aktivasi</span>
        </span>
        <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary tabular-nums">
          Step 0{step} / 05
        </span>
      </div>

      {/* Keyframe Track Progress Bar */}
      <div className="relative z-10 mb-4 h-1.5 w-full overflow-hidden rounded-full bg-surface">
        <div
          className="h-full w-full origin-left bg-primary transition-transform duration-500 ease-out"
          style={{ transform: `scaleX(${Math.max(0.06, stepProgress)})` }}
        />
      </div>

      <ol className="relative z-10 grid grid-cols-5 gap-1.5 sm:gap-2.5" aria-label="Langkah aktivasi">
        {([1, 2, 3, 4, 5] as Step[]).map((value) => {
          const active = step === value;
          const completed = step > value;
          return (
            <li key={value}>
              <button
                type="button"
                onClick={() => onSelectStep(value)}
                className={`motion-press flex w-full flex-col items-start gap-1.5 rounded-xl border p-2.5 text-left sm:p-3 ${
                  active
                    ? "border-primary bg-primary text-primary-foreground shadow-soft"
                    : completed
                      ? "border-success/30 bg-success/[0.06] text-foreground hover:border-primary/40"
                      : "border-border bg-card text-muted-foreground hover:bg-surface/70"
                }`}
                aria-current={active ? "step" : undefined}
                aria-label={`Step ${value}: ${STEP_META[value].title}`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums ${
                      active
                        ? "text-primary-foreground"
                        : completed
                          ? "text-success"
                          : "text-muted-foreground"
                    }`}
                  >
                    0{value}
                  </span>
                  <i
                    className={`${
                      completed && !active
                        ? "fa-solid fa-check text-success"
                        : STEP_META[value].icon
                    } text-xs ${active ? "text-primary-foreground" : "text-muted-foreground"}`}
                    aria-hidden="true"
                  />
                </div>
                <span className="hidden truncate text-xs font-medium sm:block">
                  {STEP_META[value].short}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

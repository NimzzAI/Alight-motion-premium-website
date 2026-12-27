import { STEP_META, type Step } from "@/components/site/activation/ActivationHelpers";

interface ActivationStepperProps {
  step: Step;
  onSelectStep: (step: Step) => void;
}

export function ActivationStepper({ step, onSelectStep }: ActivationStepperProps) {
  const stepProgress = (step - 1) / 4;

  return (
    <div className="ink-well p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-2 text-sm">
        <span className="font-semibold text-ink">Progres aktivasi</span>
        <span className="text-ink-muted">
          Tahap <span className="mono-num font-medium text-ink">{step}</span> dari{" "}
          <span className="mono-num">5</span>
        </span>
      </div>

      <div className="mb-4 h-1 w-full overflow-hidden rounded-full bg-rule">
        <div
          className="h-full w-full origin-left bg-signal transition-transform duration-[220ms] ease-[var(--ease-out)]"
          style={{ transform: `scaleX(${Math.max(0.06, stepProgress)})` }}
        />
      </div>

      <ol className="grid grid-cols-5 gap-2" aria-label="Langkah aktivasi">
        {([1, 2, 3, 4, 5] as Step[]).map((value) => {
          const active = step === value;
          const completed = step > value;
          return (
            <li key={value}>
              <button
                type="button"
                onClick={() => onSelectStep(value)}
                className={`motion-press flex min-h-12 w-full flex-col items-start justify-between gap-1 rounded-control border p-2.5 text-left sm:p-3 ${
                  active
                    ? "border-ink bg-ink text-paper"
                    : completed
                      ? "border-signal bg-signal-soft text-signal-soft-ink hover:border-ink-2"
                      : "border-rule bg-paper text-ink-muted hover:border-ink-2 hover:text-ink"
                }`}
                aria-current={active ? "step" : undefined}
                aria-label={`Tahap ${value}: ${STEP_META[value].title}`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="mono-num text-xs font-medium">0{value}</span>
                  <i
                    className={`${
                      completed && !active ? "fa-solid fa-check" : STEP_META[value].icon
                    } text-xs`}
                    aria-hidden="true"
                  />
                </div>
                <span className="hidden w-full truncate text-xs font-semibold sm:block">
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

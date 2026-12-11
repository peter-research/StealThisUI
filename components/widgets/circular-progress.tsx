import type { CSSProperties } from "react";

type CircularProgressProps = {
  value: number;
  max?: number;
  label?: string;
  size?: number;
  className?: string;
};

export function CircularProgress({
  value,
  max = 100,
  label = "Progress",
  size = 128,
  className = "",
}: CircularProgressProps) {
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
  const safeValue = Number.isFinite(value) ? Math.min(safeMax, Math.max(0, value)) : 0;
  const percent = Math.round((safeValue / safeMax) * 100);
  const circumference = 2 * Math.PI * 45;
  const dash = (percent / 100) * circumference;

  return (
    <div className={`text-center ${className}`}>
      <div
        className="relative mx-auto"
        style={{ width: size, height: size } as CSSProperties}
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <svg className="size-full" viewBox="0 0 100 100" aria-hidden="true">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-neutral-200 dark:text-neutral-700"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray={`${dash} ${circumference}`}
            strokeLinecap="round"
            className="origin-center text-blue-600 dark:text-blue-300"
            style={{ transform: "rotate(-90deg)" }}
          />
        </svg>
        <div className="absolute inset-0 grid place-content-center">
          <span className="text-xl font-semibold text-neutral-900 dark:text-white">{percent}%</span>
        </div>
      </div>
      {label && <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-200">{label}</p>}
    </div>
  );
}

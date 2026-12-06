import clsx from "clsx";
import type { ReactNode } from "react";
import { ACCENT, STATUS_LABELS, statusOf, type Accent } from "@/lib/course-meta";

export function ProgressBar({
  value,
  accent = "sky",
  size = "md",
  className,
}: {
  value: number;
  accent?: Accent;
  size?: "sm" | "md";
  className?: string;
}) {
  const safe = Math.min(100, Math.max(0, value));

  return (
    <div
      className={clsx(
        "w-full overflow-hidden rounded-full bg-white/[0.06]",
        size === "sm" ? "h-1.5" : "h-2",
        className,
      )}
      role="progressbar"
      aria-valuenow={Math.round(safe)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={clsx(
          "h-full rounded-full bg-gradient-to-r transition-[width] duration-500 ease-out",
          ACCENT[accent].bar,
        )}
        style={{ width: `${safe}%` }}
      />
    </div>
  );
}

export function ProgressRing({
  value,
  caption,
  size = 168,
  stroke = 12,
}: {
  value: number;
  caption?: string;
  size?: number;
  stroke?: number;
}) {
  const safe = Math.min(100, Math.max(0, value));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safe / 100) * circumference;

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <defs>
          <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#ringGradient)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <div className="text-4xl font-semibold tracking-tight text-white">{Math.round(safe)}%</div>
          {caption && <div className="mt-1 max-w-[130px] text-[11px] leading-tight text-muted">{caption}</div>}
        </div>
      </div>
    </div>
  );
}

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.05] px-2 py-1 text-[11px] font-medium text-slate-300",
        className,
      )}
    >
      {children}
    </span>
  );
}

const STATUS_STYLES: Record<"todo" | "in_progress" | "done", string> = {
  todo: "border-slate-500/30 bg-slate-500/10 text-slate-300",
  in_progress: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  done: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
};

const STATUS_DOTS: Record<"todo" | "in_progress" | "done", string> = {
  todo: "bg-slate-400",
  in_progress: "bg-amber-400",
  done: "bg-emerald-400",
};

export function StatusPill({ percent, className }: { percent: number; className?: string }) {
  const status = statusOf(percent);

  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium",
        STATUS_STYLES[status],
        className,
      )}
    >
      <span className={clsx("h-1.5 w-1.5 rounded-full", STATUS_DOTS[status])} />
      {STATUS_LABELS[status]}
    </span>
  );
}

export function StatCard({
  label,
  value,
  hint,
  icon,
  accent = "sky",
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  icon?: ReactNode;
  accent?: Accent;
}) {
  const palette = ACCENT[accent];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-panel/70 p-4">
      <div className={clsx("absolute -right-8 -top-8 h-20 w-20 rounded-full blur-2xl", palette.glow)} />
      <div className="relative flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-muted">{label}</p>
        {icon && (
          <span
            className={clsx(
              "grid h-7 w-7 shrink-0 place-items-center rounded-lg border",
              palette.bg,
              palette.border,
              palette.text,
            )}
          >
            {icon}
          </span>
        )}
      </div>
      <p className="relative mt-3 text-2xl font-semibold tracking-tight text-white">{value}</p>
      {hint && <p className="relative mt-0.5 text-[11px] text-slate-500">{hint}</p>}
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
      <div>
        {eyebrow && (
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-300/80">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">{title}</h2>
        {description && <p className="mt-1 max-w-2xl text-sm text-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function EmptyState({ title, description }: { title: string; description?: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-panel/40 px-6 py-14 text-center">
      <p className="text-sm font-medium text-white">{title}</p>
      {description && <p className="mx-auto mt-1 max-w-md text-sm text-muted">{description}</p>}
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import {
  HOME_PLATFORM_STATS,
  HOME_PLATFORM_STATS_QUALIFIER,
} from "../lib/markdown/home-page-content";

type StatConfig =
  | {
      kind: "count";
      end: number;
      suffix?: string;
      label: string;
      durationMs?: number;
    }
  | {
      kind: "abbreviated";
      end: number;
      unit: string;
      label: string;
      durationMs?: number;
    }
  | {
      kind: "static";
      value: string;
      label: string;
    };

const STATS: StatConfig[] = [
  {
    kind: "abbreviated",
    end: 3,
    unit: "M+",
    label: HOME_PLATFORM_STATS[0].label,
    durationMs: 1400,
  },
  {
    kind: "count",
    end: 12,
    label: HOME_PLATFORM_STATS[1].label,
    durationMs: 1400,
  },
  {
    kind: "count",
    end: 3,
    label: HOME_PLATFORM_STATS[2].label,
    durationMs: 1400,
  },
  {
    kind: "static",
    value: "$0",
    label: HOME_PLATFORM_STATS[3].label,
  },
];

function getAccessibleLabel(value: string, label: string): string {
  return `${value} ${label}`;
}

function CountUpStat({
  end,
  suffix = "",
  label,
  durationMs = 900,
}: {
  end: number;
  suffix?: string;
  label: string;
  durationMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimatedRef = useRef(false);
  const finalDisplay = `${end.toLocaleString("en-US")}${suffix}`;
  const [displayValue, setDisplayValue] = useState(finalDisplay);

  useEffect(() => {
    const el = ref.current;
    if (!el) {
      return;
    }

    let frame = 0;
    let cancelled = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimatedRef.current) {
          return;
        }

        hasAnimatedRef.current = true;
        observer.disconnect();

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setDisplayValue(finalDisplay);
          return;
        }

        const start = performance.now();
        const tick = (now: number) => {
          if (cancelled) {
            return;
          }

          const progress = Math.min((now - start) / durationMs, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.max(1, Math.round(eased * end));
          setDisplayValue(`${current.toLocaleString("en-US")}${suffix}`);

          if (progress < 1) {
            frame = requestAnimationFrame(tick);
          }
        };

        setDisplayValue(`1${suffix}`);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [durationMs, end, finalDisplay, suffix]);

  return (
    <div
      ref={ref}
      className="text-center"
      aria-label={getAccessibleLabel(finalDisplay, label)}
    >
      <div
        aria-hidden="true"
        className="font-headline text-3xl sm:text-4xl md:text-[2.75rem] font-semibold text-slate-900 tracking-tight tabular-nums leading-none"
      >
        {displayValue}
      </div>
      <div className="mt-2.5 text-sm text-slate-500 font-normal">{label}</div>
    </div>
  );
}

function AbbreviatedCountUpStat({
  end,
  unit,
  label,
  durationMs = 900,
}: {
  end: number;
  unit: string;
  label: string;
  durationMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimatedRef = useRef(false);
  const finalDisplay = `${end}${unit}`;
  const [displayValue, setDisplayValue] = useState(finalDisplay);

  useEffect(() => {
    const el = ref.current;
    if (!el) {
      return;
    }

    let frame = 0;
    let cancelled = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimatedRef.current) {
          return;
        }

        hasAnimatedRef.current = true;
        observer.disconnect();

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setDisplayValue(finalDisplay);
          return;
        }

        const start = performance.now();
        const tick = (now: number) => {
          if (cancelled) {
            return;
          }

          const progress = Math.min((now - start) / durationMs, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.max(1, Math.round(eased * end));
          setDisplayValue(`${current}${unit}`);

          if (progress < 1) {
            frame = requestAnimationFrame(tick);
          }
        };

        setDisplayValue(`1${unit}`);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [durationMs, end, finalDisplay, unit]);

  return (
    <div
      ref={ref}
      className="text-center"
      aria-label={getAccessibleLabel(finalDisplay, label)}
    >
      <div
        aria-hidden="true"
        className="font-headline text-3xl sm:text-4xl md:text-[2.75rem] font-semibold text-slate-900 tracking-tight tabular-nums leading-none"
      >
        {displayValue}
      </div>
      <div className="mt-2.5 text-sm text-slate-500 font-normal">{label}</div>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div
      className="text-center"
      aria-label={getAccessibleLabel(value, label)}
    >
      <div
        aria-hidden="true"
        className="font-headline text-3xl sm:text-4xl md:text-[2.75rem] font-semibold text-slate-900 tracking-tight leading-none"
      >
        {value}
      </div>
      <div className="mt-2.5 text-sm text-slate-500 font-normal">{label}</div>
    </div>
  );
}

export function HomePlatformStats() {
  return (
    <section className="px-5 sm:px-8 py-14 md:py-20 bg-slate-50/50 border-b border-slate-100">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6 md:gap-x-10 lg:gap-x-14">
          {STATS.map((stat) => {
            if (stat.kind === "abbreviated") {
              return (
                <AbbreviatedCountUpStat
                  key={stat.label}
                  end={stat.end}
                  unit={stat.unit}
                  label={stat.label}
                  durationMs={stat.durationMs}
                />
              );
            }

            if (stat.kind === "count") {
              return (
                <CountUpStat
                  key={stat.label}
                  end={stat.end}
                  suffix={stat.suffix}
                  label={stat.label}
                  durationMs={stat.durationMs}
                />
              );
            }

            return (
              <Stat key={stat.label} value={stat.value} label={stat.label} />
            );
          })}
        </div>
        <p className="mt-8 md:mt-10 text-center text-sm text-slate-500 max-w-2xl mx-auto">
          {HOME_PLATFORM_STATS_QUALIFIER}
        </p>
      </div>
    </section>
  );
}

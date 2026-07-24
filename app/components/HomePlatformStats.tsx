"use client";

import { useEffect, useRef, useState } from "react";

export function HomePlatformStats() {
  return (
    <section className="px-8 py-12 md:py-16 bg-white border-b border-slate-100">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 md:mb-12 text-center">
          <h2 className="font-headline text-3xl sm:text-4xl md:text-[2.75rem] lg:text-5xl font-semibold tracking-tight text-slate-900 leading-[1.12]">
            Infinite scale without
            <br />
            the{" "}
            <span className="text-[#239aaa]">wallet tax</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6 md:gap-x-10 lg:gap-x-14">
          <CountUpStat
            end={3_000_000}
            suffix="+"
            label="wallet users"
            durationMs={1400}
          />
          <CountUpStat
            end={180}
            suffix="+"
            label="countries supported"
            durationMs={1400}
          />
          <CountUpStat end={12} label="supported chains" durationMs={1400} />
          <Stat value="$0" label="MAU fees charged" lowercaseLabel={false} />
        </div>
      </div>
    </section>
  );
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
  const [value, setValue] = useState(0);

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
          setValue(end);
          return;
        }

        const start = performance.now();
        const tick = (now: number) => {
          if (cancelled) {
            return;
          }

          const progress = Math.min((now - start) / durationMs, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(eased * end));
          if (progress < 1) {
            frame = requestAnimationFrame(tick);
          }
        };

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
  }, [durationMs, end]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-headline text-3xl sm:text-4xl md:text-[2.75rem] font-semibold text-slate-900 tracking-tight tabular-nums leading-none">
        {value.toLocaleString("en-US")}
        {value >= end ? suffix : ""}
      </div>
      <div className="mt-2.5 text-sm text-slate-500 font-normal lowercase">
        {label}
      </div>
    </div>
  );
}

function Stat({
  value,
  label,
  lowercaseLabel = true,
}: {
  value: string;
  label: string;
  lowercaseLabel?: boolean;
}) {
  return (
    <div className="text-center">
      <div className="font-headline text-3xl sm:text-4xl md:text-[2.75rem] font-semibold text-slate-900 tracking-tight leading-none">
        {value}
      </div>
      <div
        className={`mt-2.5 text-sm text-slate-500 font-normal${lowercaseLabel ? " lowercase" : ""}`}
      >
        {label}
      </div>
    </div>
  );
}

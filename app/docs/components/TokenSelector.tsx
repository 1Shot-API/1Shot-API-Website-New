"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export type TokenSelectorOption = {
  id: string;
  label: string;
  logo?: string | null;
};

export function TokenSelector({
  value,
  options,
  onChange,
  label = "Token Selector",
  placeholder = "No tokens",
}: {
  value: string;
  options: TokenSelectorOption[];
  onChange: (nextValue: string) => void;
  label?: string;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const selectedOption = useMemo(
    () =>
      options.find(
        (option) => option.id.toLowerCase() === value.toLowerCase(),
      ) ?? null,
    [options, value],
  );

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (menuRef.current && !menuRef.current.contains(target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  return (
    <label className="space-y-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
      {label}
      <div className="relative" ref={menuRef}>
        <button
          type="button"
          disabled={!options.length}
          onClick={() => setOpen((current) => !current)}
          className="flex w-full items-center justify-between rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 disabled:opacity-60"
        >
          <span className="inline-flex items-center gap-2 min-w-0">
            {selectedOption ? (
              <>
                {selectedOption.logo ? (
                  <img
                    src={selectedOption.logo}
                    alt={selectedOption.label}
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px] rounded-full object-cover"
                  />
                ) : (
                  <span className="inline-block h-[18px] w-[18px] rounded-full bg-slate-200" />
                )}
                <span className="truncate">{selectedOption.label}</span>
              </>
            ) : (
              <span className="text-slate-500">{placeholder}</span>
            )}
          </span>
          <span className="text-slate-500">▾</span>
        </button>
        {open && options.length ? (
          <div className="absolute z-20 mt-1 max-h-64 w-full overflow-auto rounded-lg border border-slate-200 bg-white p-1 shadow-lg">
            {options.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => {
                  onChange(option.id);
                  setOpen(false);
                }}
                className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm text-slate-800 hover:bg-slate-100"
              >
                {option.logo ? (
                  <img
                    src={option.logo}
                    alt={option.label}
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px] rounded-full object-cover"
                  />
                ) : (
                  <span className="inline-block h-[18px] w-[18px] rounded-full bg-slate-200" />
                )}
                <span>{option.label}</span>
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </label>
  );
}

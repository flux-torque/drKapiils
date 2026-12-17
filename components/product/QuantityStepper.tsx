"use client";

import { Minus, Plus } from "lucide-react";

export function QuantityStepper({
  value,
  onChange,
  label,
  min = 1,
  max = 10,
  size = "md",
}: {
  value: number;
  onChange: (n: number) => void;
  label: string;
  min?: number;
  max?: number;
  size?: "sm" | "md";
}) {
  const h = size === "sm" ? "h-9" : "h-12";
  const w = size === "sm" ? "w-9" : "w-11";
  return (
    <div className={`inline-flex ${h} items-center rounded-full border border-line bg-ivory`} role="group" aria-label={`Quantity for ${label}`}>
      <button
        type="button"
        className={`grid ${h} ${w} place-items-center rounded-full text-ink-2 hover:text-ink disabled:opacity-40`}
        onClick={() => onChange(value - 1)}
        disabled={value <= (min === 1 && size === "sm" ? 0 : min)}
        aria-label="Decrease quantity"
      >
        <Minus size={14} />
      </button>
      <span className="min-w-6 text-center text-[14.5px] font-medium tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={`grid ${h} ${w} place-items-center rounded-full text-ink-2 hover:text-ink disabled:opacity-40`}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        <Plus size={14} />
      </button>
    </div>
  );
}

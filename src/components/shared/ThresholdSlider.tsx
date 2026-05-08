import { useState } from 'react';
import { motion } from 'framer-motion';

interface ThresholdSliderProps {
  label: string;
  unit?: string;
  max: number;
  min?: number;
  step?: number;
  /** valor abaixo do qual é "alto risco" */
  high: number;
  /** valor abaixo do qual é "médio risco" */
  medium: number;
  inverted?: boolean;
  icon?: React.ComponentType<{ className?: string }>;
}

export const ThresholdSlider = ({
  label,
  unit = '',
  max,
  min = 0,
  high,
  medium,
  icon: Icon,
}: ThresholdSliderProps) => {
  const [highVal, setHighVal] = useState(high);
  const [medVal, setMedVal] = useState(medium);

  const pctHigh = ((highVal - min) / (max - min)) * 100;
  const pctMed = ((medVal - min) / (max - min)) * 100;

  return (
    <div className="rounded-xl border border-white/[0.06] bg-card/40 p-5 backdrop-blur-md">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {Icon && (
            <div className="grid h-7 w-7 place-items-center rounded-md border border-white/10 bg-white/[0.04]">
              <Icon className="h-3.5 w-3.5 text-accent" />
            </div>
          )}
          <span className="font-display text-sm font-semibold text-white">{label}</span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[10px]">
          <span className="text-[hsl(var(--risk-high))]">
            Alto &lt;{highVal}{unit}
          </span>
          <span className="text-zinc-600">·</span>
          <span className="text-[hsl(var(--risk-medium))]">
            Médio &lt;{medVal}{unit}
          </span>
        </div>
      </div>

      {/* Track with three zones */}
      <div className="relative h-10">
        <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 overflow-hidden rounded-full">
          <div className="flex h-full w-full">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pctHigh}%` }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="h-full bg-[hsl(var(--risk-high))]"
            />
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pctMed - pctHigh}%` }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="h-full bg-[hsl(var(--risk-medium))]"
            />
            <div className="h-full flex-1 bg-[hsl(var(--risk-low))]" />
          </div>
        </div>

        {/* Thumb high */}
        <input
          type="range"
          min={min}
          max={max}
          value={highVal}
          onChange={e => setHighVal(Math.min(Number(e.target.value), medVal - 1))}
          className="threshold-thumb absolute inset-0 h-full w-full appearance-none bg-transparent"
          style={{ pointerEvents: 'auto' }}
        />
        <div
          className="pointer-events-none absolute top-1/2 grid h-5 w-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-lg ring-2 ring-[hsl(var(--risk-high))]"
          style={{ left: `${pctHigh}%` }}
        />

        {/* Thumb medium */}
        <input
          type="range"
          min={min}
          max={max}
          value={medVal}
          onChange={e => setMedVal(Math.max(Number(e.target.value), highVal + 1))}
          className="threshold-thumb absolute inset-0 h-full w-full appearance-none bg-transparent"
          style={{ pointerEvents: 'auto' }}
        />
        <div
          className="pointer-events-none absolute top-1/2 grid h-5 w-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-lg ring-2 ring-[hsl(var(--risk-medium))]"
          style={{ left: `${pctMed}%` }}
        />
      </div>

      <div className="mt-1 flex justify-between font-mono text-[10px] text-zinc-600">
        <span>{min}{unit}</span>
        <span>{max}{unit}</span>
      </div>
    </div>
  );
};

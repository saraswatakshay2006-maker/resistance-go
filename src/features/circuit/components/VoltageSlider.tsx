"use client";

import { useState, useTransition, useEffect } from "react";
import { setVoltageAction } from "../actions";

interface VoltageSliderProps {
  initialVoltage: number;
}

export function VoltageSlider({ initialVoltage }: VoltageSliderProps) {
  const [voltage, setVoltage] = useState(initialVoltage);
  const [isPending, startTransition] = useTransition();

  // Debounced update
  useEffect(() => {
    if (voltage === initialVoltage) return;
    
    const timeout = setTimeout(() => {
      startTransition(async () => {
        await setVoltageAction(voltage);
      });
    }, 500);

    return () => clearTimeout(timeout);
  }, [voltage, initialVoltage]);

  return (
    <div className="space-y-4 rounded-xl border border-border bg-surface-1/50 p-6 backdrop-blur-sm">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <span className="text-primary">⚡</span> Battery Voltage
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Set your available energy for today.
          </p>
        </div>
        <div className="text-2xl font-bold font-mono text-primary">
          {voltage.toFixed(1)}V
        </div>
      </div>
      
      <div className="relative pt-2">
        <input
          type="range"
          min="0"
          max="10"
          step="0.5"
          value={voltage}
          onChange={(e) => setVoltage(parseFloat(e.target.value))}
          className="w-full accent-primary h-2 bg-surface-2 rounded-lg appearance-none cursor-pointer"
          disabled={isPending}
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-2 font-mono">
          <span>0V (Burnout)</span>
          <span>5V (Normal)</span>
          <span>10V (Peak)</span>
        </div>
      </div>
      
      {isPending && (
        <div className="text-xs text-primary animate-pulse text-right">
          Adjusting current flow...
        </div>
      )}
    </div>
  );
}

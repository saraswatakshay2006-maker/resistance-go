export function CircuitLegend() {
  return (
    <div className="flex flex-wrap gap-4 text-xs text-muted-foreground p-4 bg-surface-1/30 rounded-xl border border-border/50">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-primary/50" />
        <span><strong className="text-foreground">Voltage (V):</strong> Your daily energy (0-10)</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-warning/50" style={{ backgroundColor: "#f59e0b" }} />
        <span><strong className="text-foreground">Resistance (Ω):</strong> Friction logged via Check-ins</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-success/50" style={{ backgroundColor: "#10b981" }} />
        <span><strong className="text-foreground">Current (A):</strong> Action flowing through the system</span>
      </div>
      <p className="w-full mt-2 pt-2 border-t border-border/50 text-[11px]">
        Ohm's Law: Higher resistance means less current flows unless you increase your voltage (energy).
      </p>
    </div>
  );
}

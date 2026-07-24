// Ohm's Law mapping: Voltage = Current × Resistance  =>  Current = Voltage / Resistance

export function computeResistance(recentCheckIns: { intensity: number }[]): number {
  // Base resistance starts at 1.0 (near-zero friction)
  // Rolling average of last 7 days of check-in intensity (1-10), scaled to Ohms (1-20 range)
  if (recentCheckIns.length === 0) return 1.0;
  
  const avgIntensity = recentCheckIns.reduce((sum, c) => sum + c.intensity, 0) / recentCheckIns.length;
  
  // 1-20 Ω range mapping
  return Math.max(1.0, avgIntensity * 2); 
}

export function computeCurrent(voltage: number, resistanceOhms: number): number {
  // Guard against divide-by-zero; clamp output for animation stability
  const safeResistance = Math.max(resistanceOhms, 0.5);
  // Output a current value clamped between 0 and 10 for safe UI scaling
  return Math.min(10, Math.max(0, voltage / safeResistance));
}

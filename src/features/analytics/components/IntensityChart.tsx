"use client";

import { useMemo } from "react";
import { format, parseISO, subDays } from "date-fns";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

type CheckIn = {
  id: string;
  created_at: string;
  intensity: number;
};

export function IntensityChart({ checkIns }: { checkIns: CheckIn[] }) {
  const data = useMemo(() => {
    // Generate last 14 days
    const last14Days = Array.from({ length: 14 }).map((_, i) => {
      const d = subDays(new Date(), 13 - i);
      return {
        date: format(d, "yyyy-MM-dd"),
        display: format(d, "MMM d"),
        intensity: 0,
        count: 0
      };
    });

    // Populate data
    checkIns.forEach(c => {
      const d = format(parseISO(c.created_at), "yyyy-MM-dd");
      const dayData = last14Days.find(x => x.date === d);
      if (dayData) {
        dayData.intensity = Math.max(dayData.intensity, c.intensity); // Track max intensity per day
        dayData.count++;
      }
    });

    return last14Days;
  }, [checkIns]);

  if (checkIns.length === 0) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
        Not enough data for intensity trends.
      </div>
    );
  }

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorIntensity" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
          <XAxis 
            dataKey="display" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} 
            dy={10}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
            domain={[0, 10]}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: "var(--color-surface-1)", 
              border: "1px solid var(--color-border)",
              borderRadius: "0.5rem"
            }}
            itemStyle={{ color: "var(--color-foreground)" }}
          />
          <Area 
            type="monotone" 
            dataKey="intensity" 
            stroke="var(--color-primary)" 
            fillOpacity={1} 
            fill="url(#colorIntensity)" 
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

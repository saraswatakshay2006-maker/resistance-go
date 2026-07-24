"use client";

import { useMemo } from "react";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

type CheckIn = {
  categories: string[];
};

export function CategoryChart({ checkIns }: { checkIns: CheckIn[] }) {
  const data = useMemo(() => {
    const counts: Record<string, number> = {};
    
    checkIns.forEach(c => {
      c.categories.forEach(cat => {
        counts[cat] = (counts[cat] || 0) + 1;
      });
    });

    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5); // Top 5 categories
  }, [checkIns]);

  if (data.length === 0) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
        Not enough data for category breakdown.
      </div>
    );
  }

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 10, right: 30, left: 40, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="var(--color-border)" />
          <XAxis 
            type="number" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
          />
          <YAxis 
            dataKey="name" 
            type="category" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 12, fill: "var(--color-foreground)" }}
          />
          <Tooltip 
            cursor={{ fill: "var(--color-surface-1)" }}
            contentStyle={{ 
              backgroundColor: "var(--color-surface-1)", 
              border: "1px solid var(--color-border)",
              borderRadius: "0.5rem"
            }}
          />
          <Bar dataKey="count" fill="var(--color-primary)" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { getTodayComparisonAction } from "../actions";

export function ParallelSelfPanel() {
  const [data, setData] = useState<{ parallel: number; real: number } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const res = await getTodayComparisonAction();
      if (res.data) setData(res.data);
      setLoading(false);
    }
    loadData();
  }, []);

  if (loading) {
    return <div className="animate-pulse h-24 bg-surface-1/50 rounded-xl" />;
  }

  if (!data) return null;

  const { parallel, real } = data;
  const isAhead = real >= parallel && parallel > 0;
  const isBehind = real < parallel;

  return (
    <div className="glass-card p-6 border-l-4 border-l-primary relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      </div>
      
      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
        Parallel-Self Comparison
      </h3>
      
      <p className="text-sm md:text-base text-foreground leading-relaxed">
        Parallel-You completed <strong className="text-primary">{parallel} tasks</strong> today.
        <br />
        You've completed <strong>{real}</strong>.
      </p>

      {isAhead && (
        <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-success bg-success/10 px-3 py-1 rounded-full">
          <span>🔥</span> You're ahead of Parallel-You today. Keep it up!
        </div>
      )}
      
      {isBehind && (
        <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-warning bg-warning/10 px-3 py-1 rounded-full text-[#f59e0b]">
          <span>⚡</span> Parallel-You is pulling ahead. Close the gap.
        </div>
      )}
      
      {parallel === 0 && real === 0 && (
        <div className="mt-4 text-xs text-muted-foreground italic">
          No tasks scheduled for today yet.
        </div>
      )}
    </div>
  );
}

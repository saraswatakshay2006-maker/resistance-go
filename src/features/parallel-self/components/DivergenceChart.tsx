"use client";

import { useEffect, useState, useMemo } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { format, parseISO } from "date-fns";
import { getDivergenceDataAction } from "../actions";
import { motion, AnimatePresence } from "framer-motion";

export function DivergenceChart() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      const res = await getDivergenceDataAction();
      if (res.data) {
        // Process data into cumulative time-series
        // We want one point per day where events occurred
        const dailyCounts: Record<string, { p: number, r: number }> = {};
        let highestDivergenceTask: { title: string; days: number } | null = null;

        res.data.forEach((event: any) => {
          // Parallel completion date
          if (event.parallel_completed_at) {
            const pDate = format(parseISO(event.parallel_completed_at), "yyyy-MM-dd");
            if (!dailyCounts[pDate]) dailyCounts[pDate] = { p: 0, r: 0 };
            dailyCounts[pDate].p += 1;
          }
          
          // Real completion date
          if (event.real_completed_at) {
            const rDate = format(parseISO(event.real_completed_at), "yyyy-MM-dd");
            if (!dailyCounts[rDate]) dailyCounts[rDate] = { p: 0, r: 0 };
            dailyCounts[rDate].r += 1;
          }

          // Check for high divergence (e.g., > 3 days) to trigger toast
          if (event.divergence_days && event.divergence_days > 3 && !highestDivergenceTask) {
            highestDivergenceTask = {
              title: event.tasks?.title || "a task",
              days: Math.floor(event.divergence_days)
            };
          }
        });

        // Sort dates
        const sortedDates = Object.keys(dailyCounts).sort();
        
        let cumP = 0;
        let cumR = 0;
        let chartData = sortedDates.map(date => {
          cumP += dailyCounts[date].p;
          cumR += dailyCounts[date].r;
          return {
            date: format(parseISO(date), "MMM d"),
            parallelCumulative: cumP,
            realCumulative: cumR,
          };
        });

        // Pad data so Recharts can draw a line/area even on day 1
        if (chartData.length === 1) {
          const firstDate = parseISO(sortedDates[0] || new Date().toISOString());
          const yesterday = new Date(firstDate);
          yesterday.setDate(yesterday.getDate() - 1);
          chartData = [
            {
              date: format(yesterday, "MMM d"),
              parallelCumulative: 0,
              realCumulative: 0,
            },
            ...chartData
          ];
        } else if (chartData.length === 0) {
          const today = new Date();
          const yesterday = new Date();
          yesterday.setDate(today.getDate() - 1);
          chartData = [
            {
              date: format(yesterday, "MMM d"),
              parallelCumulative: 0,
              realCumulative: 0,
            },
            {
              date: format(today, "MMM d"),
              parallelCumulative: 0,
              realCumulative: 0,
            }
          ];
        }

        setData(chartData);
        
        // Show notification once if threshold breached (simulate toast)
        if (highestDivergenceTask) {
          setToastMsg(`Parallel-You finished '${highestDivergenceTask.title}' ${highestDivergenceTask.days} days before you did.`);
          setTimeout(() => setToastMsg(null), 8000);
        }
      }
      setLoading(false);
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="h-[300px] w-full flex items-center justify-center bg-surface-1/50 rounded-xl animate-pulse">
        <p className="text-muted">Loading divergence data...</p>
      </div>
    );
  }


  return (
    <div className="relative w-full h-[300px] glass-card p-6 flex flex-col">
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-4 left-1/2 -translate-x-1/2 z-10 bg-warning/90 text-warning-foreground px-4 py-2 rounded-full shadow-lg text-xs font-medium border border-warning"
            style={{ backgroundColor: "#f59e0b", color: "#fff" }}
          >
            ⚠️ {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground">Divergence Gap</h3>
        <p className="text-xs text-muted-foreground">Cumulative completions: Real vs. Parallel</p>
      </div>
      
      <div className="flex-1 min-h-0 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorGap" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} opacity={0.5} />
            <XAxis 
              dataKey="date" 
              stroke="var(--color-muted)" 
              fontSize={12} 
              tickLine={false} 
              axisLine={false} 
              dy={10} 
            />
            <YAxis 
              stroke="var(--color-muted)" 
              fontSize={12} 
              tickLine={false} 
              axisLine={false} 
              allowDecimals={false}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: "var(--color-surface-2)", 
                border: "1px solid var(--color-border)",
                borderRadius: "0.5rem",
                color: "var(--color-foreground)"
              }} 
            />
            
            {/* The gap area fill */}
            <Area 
              type="monotone" 
              dataKey="parallelCumulative" 
              name="Parallel-You"
              stroke="#ef4444" 
              strokeWidth={2}
              strokeDasharray="4 4"
              fillOpacity={1} 
              fill="url(#colorGap)" 
            />
            <Area 
              type="monotone" 
              dataKey="realCumulative" 
              name="Real-You"
              stroke="var(--color-primary)" 
              strokeWidth={3}
              fillOpacity={0} 
              fill="none" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

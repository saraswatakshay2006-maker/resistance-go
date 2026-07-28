import type { Metadata } from "next";
import { PageTransition } from "@/components/animations";
import { getRecentCheckInsAction } from "@/features/resistance/actions";
import { IntensityChart } from "@/features/analytics/components/IntensityChart";
import { CategoryChart } from "@/features/analytics/components/CategoryChart";
import { BarChart3, Activity } from "lucide-react";

export const metadata: Metadata = {
  title: "Analytics",
  description: "Dive deep into your resistance patterns with detailed analytics.",
  alternates: {
    canonical: "/analytics",
  },
};

export default async function AnalyticsPage() {
  const { data: checkIns } = await getRecentCheckInsAction(500);
  const safeCheckIns = checkIns || [];

  // Compute some basic stats
  const total = safeCheckIns.length;
  const avgIntensity = total > 0 
    ? (safeCheckIns.reduce((sum, c) => sum + c.intensity, 0) / total).toFixed(1)
    : "0";

  return (
    <PageTransition>
      <div className="space-y-6 max-w-5xl">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted">Dive deep into your resistance patterns.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-card p-6">
             <div className="flex items-center gap-3 mb-2">
               <Activity className="h-5 w-5 text-primary" />
               <h3 className="font-semibold">Average Intensity</h3>
             </div>
             <p className="text-4xl font-bold">{avgIntensity}<span className="text-lg text-muted-foreground ml-1">/ 10</span></p>
             <p className="text-sm text-muted mt-2">Across all recorded check-ins</p>
          </div>
          <div className="glass-card p-6">
             <div className="flex items-center gap-3 mb-2">
               <BarChart3 className="h-5 w-5 text-primary" />
               <h3 className="font-semibold">Total Logs</h3>
             </div>
             <p className="text-4xl font-bold">{total}</p>
             <p className="text-sm text-muted mt-2">Check-in events recorded</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card p-6">
             <h3 className="font-semibold mb-6">Intensity Trend (Last 14 Days)</h3>
             <IntensityChart checkIns={safeCheckIns} />
          </div>
          <div className="glass-card p-6">
             <h3 className="font-semibold mb-6">Top Resistance Categories</h3>
             <CategoryChart checkIns={safeCheckIns} />
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

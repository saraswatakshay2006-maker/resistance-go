import { Suspense } from "react";
import { PageTransition } from "@/components/animations";
import { getRecentCheckInsAction } from "@/features/resistance/actions";
import { getProfileAction } from "@/features/settings/actions";
import { LevelProgressBar } from "@/features/gamification/components/LevelProgressBar";
import { CircuitDiagram } from "@/features/circuit/components/CircuitDiagram";
import { VoltageSlider } from "@/features/circuit/components/VoltageSlider";
import { CircuitLegend } from "@/features/circuit/components/CircuitLegend";
import { ParallelSelfPanel } from "@/features/parallel-self/components/ParallelSelfPanel";
import { DivergenceChart } from "@/features/parallel-self/components/DivergenceChart";
import { getDivergenceDataAction } from "@/features/parallel-self/actions";
import { format } from "date-fns";
import { Flame } from "lucide-react";
import { CardSkeleton, Skeleton } from "@/components/shared/loading-skeleton";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Overview of your resistance stats, circuit diagram, and parallel-self progress.",
  alternates: {
    canonical: "/dashboard",
  },
};

async function ProfileSection() {
  const { data: profile } = await getProfileAction();
  
  if (!profile) return null;

  return (
    <>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted">Your resistance overview at a glance.</p>
        </div>
        
        <div className="flex items-center gap-3 bg-orange-500/10 border border-orange-500/20 text-orange-500 px-4 py-2 rounded-xl">
          <Flame className="h-5 w-5 animate-pulse" />
          <div>
            <p className="text-sm font-bold leading-none">{profile.current_streak} Day Streak</p>
            <p className="text-xs opacity-80 mt-1">Highest: {profile.highest_streak}</p>
          </div>
        </div>
      </div>

      <LevelProgressBar level={profile.level} xp={profile.xp} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <CircuitDiagram 
            voltage={profile.voltage || 5.0} 
            resistanceOhms={profile.resistance_ohms || 1.0} 
            currentOutput={profile.current_output || 0.0} 
          />
          <CircuitLegend />
        </div>
        <div>
          <VoltageSlider initialVoltage={profile.voltage || 5.0} />
        </div>
      </div>
    </>
  );
}

function ProfileSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between">
        <div className="space-y-2">
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-4 w-48" />
        </div>
        <Skeleton className="h-12 w-32 rounded-xl" />
      </div>
      <Skeleton className="h-4 w-full rounded-full" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Skeleton className="h-[250px] w-full rounded-2xl" />
        </div>
        <Skeleton className="h-[250px] w-full rounded-2xl" />
      </div>
    </div>
  );
}

async function StatsSection() {
  const { data: checkIns, error } = await getRecentCheckInsAction(100);

  let todayScore = "—";
  let totalCheckIns = "0";
  let topResistance = "—";

  if (!error && checkIns && checkIns.length > 0) {
    totalCheckIns = checkIns.length.toString();

    const todayStr = format(new Date(), "yyyy-MM-dd");
    const todayCheckIn = checkIns.find(
      (c) => format(new Date(c.created_at), "yyyy-MM-dd") === todayStr
    );
    if (todayCheckIn) {
      todayScore = todayCheckIn.intensity.toString();
    }

    const categoryCounts: Record<string, number> = {};
    checkIns.forEach((c) => {
      c.categories.forEach((cat: string) => {
        categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
      });
    });
    const sortedCategories = Object.entries(categoryCounts).sort(
      (a, b) => b[1] - a[1]
    );
    if (sortedCategories.length > 0) {
      topResistance = sortedCategories[0][0];
    }
  }

  const computedStats = [
    { label: "Today's Score", value: todayScore, change: todayScore === "—" ? "No check-in yet" : "out of 10" },
    { label: "Total Check-ins", value: totalCheckIns, change: "all time" },
    { label: "Top Resistance", value: topResistance, change: "most frequent" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {computedStats.map((stat) => (
          <div key={stat.label} className="glass-card p-6 hover:border-primary/50 transition-colors">
            <p className="text-xs font-medium uppercase tracking-wider text-muted">
              {stat.label}
            </p>
            <p className="mt-2 text-3xl font-bold">{stat.value}</p>
            <p className="mt-1 text-xs text-muted">{stat.change}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="glass-card flex min-h-[300px] flex-col p-6">
            <div className="mb-4">
              <p className="text-lg font-semibold">Recent Check-ins</p>
            </div>
            {(!checkIns || checkIns.length === 0) ? (
              <div className="flex-1 flex items-center justify-center">
                <p className="text-sm text-muted">Complete a check-in to start tracking</p>
              </div>
            ) : (
              <div className="text-sm text-left w-full space-y-3">
                {checkIns.slice(0, 3).map((c) => (
                  <div key={c.id} className="p-4 border border-border/50 rounded-xl flex justify-between items-center bg-surface-1 hover:bg-surface-2 transition-colors">
                    <div>
                      <p className="font-medium text-foreground">{format(new Date(c.created_at), "MMM d, h:mm a")}</p>
                      <p className="text-xs text-muted-foreground mt-1">{c.categories.join(", ")}</p>
                    </div>
                    <div className="font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
                      Int: {c.intensity}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="glass-card flex min-h-[300px] flex-col p-6">
          <div className="mb-4">
            <p className="text-lg font-semibold">Top Categories</p>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-2">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-2">
              <Flame className="h-8 w-8 text-primary" />
            </div>
            <p className="text-sm text-muted">
              {topResistance !== "—" ? `You mostly struggle with ` : "Your most common resistance types"}
            </p>
            {topResistance !== "—" && (
              <p className="text-xl font-bold text-foreground">{topResistance}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatsSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Skeleton className="h-[300px] w-full rounded-2xl" />
        </div>
        <Skeleton className="h-[300px] w-full rounded-2xl" />
      </div>
    </div>
  );
}

async function DivergenceSection() {
  const divergenceRes = await getDivergenceDataAction();
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <DivergenceChart events={divergenceRes.data || []} />
      </div>
      <div>
        <ParallelSelfPanel />
      </div>
    </div>
  );
}

function DivergenceSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <Skeleton className="h-[350px] w-full rounded-2xl" />
      </div>
      <div>
        <Skeleton className="h-[350px] w-full rounded-2xl" />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <PageTransition>
      <div className="space-y-8">
        <Suspense fallback={<ProfileSkeleton />}>
          <ProfileSection />
        </Suspense>

        <Suspense fallback={<StatsSkeleton />}>
          <StatsSection />
        </Suspense>

        <Suspense fallback={<DivergenceSkeleton />}>
          <DivergenceSection />
        </Suspense>
      </div>
    </PageTransition>
  );
}

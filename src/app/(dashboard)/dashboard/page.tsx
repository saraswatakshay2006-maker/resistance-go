import { PageTransition } from "@/components/animations";
import { getRecentCheckInsAction } from "@/features/resistance/actions";
import { getProfileAction } from "@/features/settings/actions";
import { LevelProgressBar } from "@/features/gamification/components/LevelProgressBar";
import { CircuitDiagram } from "@/features/circuit/components/CircuitDiagram";
import { VoltageSlider } from "@/features/circuit/components/VoltageSlider";
import { CircuitLegend } from "@/features/circuit/components/CircuitLegend";
import { ParallelSelfPanel } from "@/features/parallel-self/components/ParallelSelfPanel";
import { DivergenceChart } from "@/features/parallel-self/components/DivergenceChart";
import { format } from "date-fns";
import { Flame } from "lucide-react";

export default async function DashboardPage() {
  const [{ data: checkIns, error }, { data: profile }] = await Promise.all([
    getRecentCheckInsAction(100),
    getProfileAction()
  ]);

  // Default stats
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
    <PageTransition>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted">Your resistance overview at a glance.</p>
          </div>
          
          {profile && (
            <div className="flex items-center gap-3 bg-orange-500/10 border border-orange-500/20 text-orange-500 px-4 py-2 rounded-xl">
              <Flame className="h-5 w-5 animate-pulse" />
              <div>
                <p className="text-sm font-bold leading-none">{profile.current_streak} Day Streak</p>
                <p className="text-xs opacity-80 mt-1">Highest: {profile.highest_streak}</p>
              </div>
            </div>
          )}
        </div>

        {profile && <LevelProgressBar level={profile.level} xp={profile.xp} />}

        {profile && (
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
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {computedStats.map((stat) => (
            <div key={stat.label} className="glass-card p-6">
              <p className="text-xs font-medium uppercase tracking-wider text-muted">
                {stat.label}
              </p>
              <p className="mt-2 text-3xl font-bold">{stat.value}</p>
              <p className="mt-1 text-xs text-muted">{stat.change}</p>
            </div>
          ))}
        </div>

        {/* Content grid placeholder for future charts */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="glass-card flex h-[300px] items-center justify-center p-6">
              <div className="text-center space-y-4">
                <p className="text-lg font-semibold">Recent Check-ins</p>
                {(!checkIns || checkIns.length === 0) ? (
                  <p className="text-sm text-muted">Complete a check-in to start tracking</p>
                ) : (
                  <div className="text-sm text-left w-full space-y-2">
                    {checkIns.slice(0, 3).map((c) => (
                      <div key={c.id} className="p-3 border border-border/50 rounded-lg flex justify-between items-center bg-surface-1">
                        <div>
                          <p className="font-medium">{format(new Date(c.created_at), "MMM d, h:mm a")}</p>
                          <p className="text-xs text-muted-foreground">{c.categories.join(", ")}</p>
                        </div>
                        <div className="font-bold text-primary">Int: {c.intensity}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="glass-card flex h-[300px] items-center justify-center p-6">
            <div className="text-center">
              <p className="text-lg font-semibold">Top Categories</p>
              <p className="text-sm text-muted">
                {topResistance !== "—" ? `You mostly struggle with ${topResistance}.` : "Your most common resistance types"}
              </p>
            </div>
          </div>
        </div>

        {/* Layer 2: Parallel-Self Divergence */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <DivergenceChart />
          </div>
          <div>
            <ParallelSelfPanel />
          </div>
        </div>

      </div>
    </PageTransition>
  );
}

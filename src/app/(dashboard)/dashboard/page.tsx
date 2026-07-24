import { PageTransition } from "@/components/animations";

export default function DashboardPage() {
  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted">
            Your resistance overview at a glance.
          </p>
        </div>

        {/* Stats row placeholder — will be replaced in Phase 4 */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {placeholderStats.map((stat) => (
            <div key={stat.label} className="glass-card p-6">
              <p className="text-xs font-medium uppercase tracking-wider text-muted">
                {stat.label}
              </p>
              <p className="mt-2 text-3xl font-bold">{stat.value}</p>
              <p className="mt-1 text-xs text-muted">{stat.change}</p>
            </div>
          ))}
        </div>

        {/* Content grid placeholder */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="glass-card flex h-[300px] items-center justify-center p-6">
              <div className="text-center">
                <p className="text-lg font-semibold">Weekly Resistance Trend</p>
                <p className="text-sm text-muted">
                  Complete a check-in to start tracking
                </p>
              </div>
            </div>
          </div>
          <div className="glass-card flex h-[300px] items-center justify-center p-6">
            <div className="text-center">
              <p className="text-lg font-semibold">Top Categories</p>
              <p className="text-sm text-muted">
                Your most common resistance types
              </p>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

const placeholderStats = [
  { label: "Today's Score", value: "—", change: "No check-in yet" },
  { label: "Current Streak", value: "0", change: "days" },
  { label: "Total Check-ins", value: "0", change: "all time" },
  { label: "Top Resistance", value: "—", change: "most frequent" },
] as const;

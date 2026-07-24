import type { Metadata } from "next";
import { PageTransition } from "@/components/animations";
import { EmptyState } from "@/components/shared";
import { BarChart3 } from "lucide-react";

export const metadata: Metadata = {
  title: "Analytics",
};

export default function AnalyticsPage() {
  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted">Charts, trends, and insights into your patterns.</p>
        </div>
        <EmptyState
          icon={BarChart3}
          title="Analytics coming soon"
          description="Visualize your resistance patterns with charts, heatmaps, and reports. Built in Phase 6."
        />
      </div>
    </PageTransition>
  );
}

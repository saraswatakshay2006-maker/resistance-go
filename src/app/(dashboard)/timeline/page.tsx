import type { Metadata } from "next";
import { PageTransition } from "@/components/animations";
import { EmptyState } from "@/components/shared";
import { Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Timeline",
};

export default function TimelinePage() {
  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Timeline</h1>
          <p className="text-muted">Your resistance journey over time.</p>
        </div>
        <EmptyState
          icon={Clock}
          title="Timeline coming soon"
          description="A chronological view of your resistance check-ins and breakthroughs. Built in Phase 5."
        />
      </div>
    </PageTransition>
  );
}

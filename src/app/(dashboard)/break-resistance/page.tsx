import type { Metadata } from "next";
import { PageTransition } from "@/components/animations";
import { EmptyState } from "@/components/shared";
import { Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Break Resistance",
};

export default function BreakResistancePage() {
  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Break Resistance</h1>
          <p className="text-muted">Decompose blocks into actionable steps.</p>
        </div>
        <EmptyState
          icon={Zap}
          title="Break Resistance coming soon"
          description="This feature will help you break down resistance into smaller, manageable tasks. Built in Phase 5."
        />
      </div>
    </PageTransition>
  );
}

import type { Metadata } from "next";
import { PageTransition } from "@/components/animations";
import { EmptyState } from "@/components/shared";
import { CalendarDays } from "lucide-react";

export const metadata: Metadata = {
  title: "Calendar",
};

export default function CalendarPage() {
  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Calendar</h1>
          <p className="text-muted">View your resistance data on a calendar.</p>
        </div>
        <EmptyState
          icon={CalendarDays}
          title="Calendar coming soon"
          description="See your resistance patterns visualized across days, weeks, and months. Built in Phase 6."
        />
      </div>
    </PageTransition>
  );
}

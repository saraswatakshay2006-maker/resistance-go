import type { Metadata } from "next";
import { PageTransition } from "@/components/animations";
import { getRecentCheckInsAction } from "@/features/resistance/actions";
import { ResistanceCalendar } from "@/features/analytics/components/ResistanceCalendar";

export const metadata: Metadata = {
  title: "Calendar",
};

export default async function CalendarPage() {
  const { data: checkIns } = await getRecentCheckInsAction(1000);

  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Calendar</h1>
          <p className="text-muted">View your resistance data on a calendar.</p>
        </div>
        
        <ResistanceCalendar checkIns={checkIns || []} />
      </div>
    </PageTransition>
  );
}

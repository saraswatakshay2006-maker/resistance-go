import type { Metadata } from "next";
import { PageTransition } from "@/components/animations";
import { getRecentCheckInsAction } from "@/features/resistance/actions";
import { format } from "date-fns";
import { Activity } from "lucide-react";

export const metadata: Metadata = {
  title: "Timeline",
  description: "A chronological view of your resistance events.",
  alternates: {
    canonical: "/timeline",
  },
};

export default async function TimelinePage() {
  const { data: checkIns } = await getRecentCheckInsAction(50);

  return (
    <PageTransition>
      <div className="space-y-6 max-w-3xl mx-auto">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Timeline</h1>
          <p className="text-muted">A chronological view of your resistance journey.</p>
        </div>

        {!checkIns || checkIns.length === 0 ? (
          <div className="p-12 text-center text-muted border border-border/50 rounded-xl bg-surface-0 border-dashed">
            <Activity className="h-8 w-8 mx-auto mb-4 opacity-50" />
            No timeline events. Start checking in to see your journey.
          </div>
        ) : (
          <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
            {checkIns.map((item) => (
              <div key={item.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                {/* Marker */}
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-primary text-primary-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute left-0 md:left-1/2 -translate-x-1/2">
                  <span className="font-bold text-sm">{item.intensity}</span>
                </div>
                {/* Content */}
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-surface-0 border border-border/50 p-4 rounded-xl shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-bold text-sm">{item.categories.join(", ")}</div>
                    <time className="text-xs text-muted-foreground font-medium">{format(new Date(item.created_at), "MMM d, h:mm a")}</time>
                  </div>
                  {(item.note || item.context) && (
                    <div className="text-sm text-foreground">
                      {item.context && <p className="mb-1"><span className="font-medium text-muted-foreground">Context:</span> {item.context}</p>}
                      {item.note && <p className="whitespace-pre-wrap mt-2 pt-2 border-t border-border/50">{item.note}</p>}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  );
}

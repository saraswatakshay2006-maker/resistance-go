import type { Metadata } from "next";
import { PageTransition } from "@/components/animations";
import { getRecentCheckInsAction } from "@/features/resistance/actions";
import { format } from "date-fns";
import { Activity } from "lucide-react";

export const metadata: Metadata = {
  title: "History",
  description: "View your past resistance logs and check-ins.",
  alternates: {
    canonical: "/history",
  },
};

export default async function HistoryPage() {
  const { data: checkIns } = await getRecentCheckInsAction(100);

  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Resistance History</h1>
          <p className="text-muted">Browse your past check-ins.</p>
        </div>

        {!checkIns || checkIns.length === 0 ? (
          <div className="p-12 text-center text-muted border border-border/50 rounded-xl bg-surface-0 border-dashed">
            <Activity className="h-8 w-8 mx-auto mb-4 opacity-50" />
            No history yet. Start by checking in.
          </div>
        ) : (
          <div className="bg-surface-0 border border-border/50 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-surface-1 text-muted-foreground uppercase text-xs">
                  <tr>
                    <th className="px-6 py-4 font-medium">Date</th>
                    <th className="px-6 py-4 font-medium">Intensity</th>
                    <th className="px-6 py-4 font-medium">Categories</th>
                    <th className="px-6 py-4 font-medium">Context</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {checkIns.map((item) => (
                    <tr key={item.id} className="hover:bg-surface-1/50 transition-colors">
                      <td className="px-6 py-4 font-medium">{format(new Date(item.created_at), "MMM d, yyyy h:mm a")}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary font-bold text-xs">
                          {item.intensity}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1">
                          {item.categories.map((cat: string) => (
                            <span key={cat} className="px-2 py-0.5 rounded-full bg-surface-2 text-xs">
                              {cat}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 max-w-[200px] truncate" title={item.context}>
                        {item.context || "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
}

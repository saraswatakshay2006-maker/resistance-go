import type { Metadata } from "next";
import { PageTransition } from "@/components/animations";
import { JournalForm } from "@/features/journal/components/JournalForm";
import { getJournalsAction } from "@/features/journal/actions";
import { format } from "date-fns";

export const metadata: Metadata = {
  title: "Reflection",
  description: "Journal your thoughts and reflect on your resistance.",
  alternates: {
    canonical: "/reflection",
  },
};

export default async function ReflectionPage() {
  const { data: journals } = await getJournalsAction(50);

  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Reflection & Journaling</h1>
          <p className="text-muted">Process your resistance through writing.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <div className="bg-surface-0 border border-border/50 rounded-xl p-6 sticky top-6">
              <h2 className="text-lg font-semibold mb-4">New Entry</h2>
              <JournalForm />
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-semibold">Past Entries</h2>
            {!journals || journals.length === 0 ? (
              <div className="p-8 text-center text-muted border border-border/50 rounded-xl bg-surface-0 border-dashed">
                No entries yet. Start writing your first reflection.
              </div>
            ) : (
              <div className="space-y-4">
                {journals.map((journal) => (
                  <div key={journal.id} className="p-6 bg-surface-0 border border-border/50 rounded-xl space-y-3">
                    <div className="flex justify-between items-center text-sm text-muted-foreground">
                      <span>{format(new Date(journal.created_at), "MMMM d, yyyy h:mm a")}</span>
                      <span>Mood: {journal.mood}/5</span>
                    </div>
                    <p className="whitespace-pre-wrap text-sm text-foreground">{journal.content}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

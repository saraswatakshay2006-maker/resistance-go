import type { Metadata } from "next";
import { PageTransition } from "@/components/animations";
import { TaskForm } from "@/features/resistance/components/TaskForm";
import { TaskList } from "@/features/resistance/components/TaskList";
import { getTasksAction } from "@/features/resistance/actions";

export const metadata: Metadata = {
  title: "Break Resistance",
  description: "Break down your resistance into manageable tasks.",
  alternates: {
    canonical: "/break-resistance",
  },
};

export default async function BreakResistancePage() {
  const { data: tasks } = await getTasksAction();

  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Break Resistance</h1>
          <p className="text-muted">Decompose blocks into actionable steps.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <div className="bg-surface-0 border border-border/50 rounded-xl p-6 sticky top-6">
              <h2 className="text-lg font-semibold mb-4">Add Step</h2>
              <TaskForm />
            </div>
          </div>
          <div className="lg:col-span-2">
            <TaskList tasks={tasks || []} />
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

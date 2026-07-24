"use client";

import { useTransition } from "react";
import { completeTaskAction } from "../actions";
import { CheckCircle2, Circle } from "lucide-react";
import { fireConfetti } from "@/lib/confetti";

type Task = {
  id: string;
  title: string;
  description: string | null;
  priority: string;
  status: string;
  created_at: string;
};

export function TaskList({ tasks }: { tasks: Task[] }) {
  const [isPending, startTransition] = useTransition();

  const toggleTask = (id: string, currentStatus: string) => {
    startTransition(async () => {
      const result = await completeTaskAction(id, currentStatus);
      if (currentStatus !== "completed" && result?.gamification) {
        fireConfetti(result.gamification.leveledUp);
      }
    });
  };

  if (tasks.length === 0) {
    return (
      <div className="p-8 text-center text-muted border border-border/50 rounded-xl bg-surface-0 border-dashed">
        No tasks yet. Break down your resistance into a small step.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <div
          key={task.id}
          className={`p-4 border border-border/50 rounded-xl flex gap-4 transition-all ${
            task.status === "completed" ? "opacity-50 bg-surface-1" : "bg-surface-0 hover:border-primary/50"
          }`}
        >
          <button
            onClick={() => toggleTask(task.id, task.status)}
            disabled={isPending}
            className="flex-shrink-0 mt-0.5 text-muted-foreground hover:text-primary transition-colors disabled:opacity-50"
          >
            {task.status === "completed" ? (
              <CheckCircle2 className="h-5 w-5 text-green-500" />
            ) : (
              <Circle className="h-5 w-5" />
            )}
          </button>
          <div className="flex-1 space-y-1">
            <div className="flex justify-between items-start gap-4">
              <p
                className={`text-sm font-medium ${
                  task.status === "completed" ? "line-through text-muted-foreground" : "text-foreground"
                }`}
              >
                {task.title}
              </p>
              <span
                className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full ${
                  task.priority === "critical"
                    ? "bg-red-500/10 text-red-500"
                    : task.priority === "high"
                    ? "bg-orange-500/10 text-orange-500"
                    : task.priority === "medium"
                    ? "bg-blue-500/10 text-blue-500"
                    : "bg-surface-2 text-muted-foreground"
                }`}
              >
                {task.priority}
              </span>
            </div>
            {task.description && (
              <p className="text-xs text-muted-foreground whitespace-pre-wrap">{task.description}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

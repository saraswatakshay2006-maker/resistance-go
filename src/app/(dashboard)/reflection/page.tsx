import type { Metadata } from "next";
import { PageTransition } from "@/components/animations";
import { EmptyState } from "@/components/shared";
import { BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Reflection",
};

export default function ReflectionPage() {
  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Reflection</h1>
          <p className="text-muted">Daily journal and reflection entries.</p>
        </div>
        <EmptyState
          icon={BookOpen}
          title="Reflection coming soon"
          description="Write daily reflections and track your mood alongside resistance patterns. Built in Phase 5."
        />
      </div>
    </PageTransition>
  );
}

import type { Metadata } from "next";
import { PageTransition } from "@/components/animations";
import { EmptyState } from "@/components/shared";
import { Activity } from "lucide-react";

export const metadata: Metadata = {
  title: "Resistance Check-in",
};

export default function CheckInPage() {
  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Resistance Check-in</h1>
          <p className="text-muted">Log what&apos;s blocking you today.</p>
        </div>
        <EmptyState
          icon={Activity}
          title="Check-in coming soon"
          description="The daily resistance check-in flow will be built in Phase 4. This will let you log intensity, categories, and notes."
        />
      </div>
    </PageTransition>
  );
}

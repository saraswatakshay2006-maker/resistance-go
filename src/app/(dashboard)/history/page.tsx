import type { Metadata } from "next";
import { PageTransition } from "@/components/animations";
import { EmptyState } from "@/components/shared";
import { History as HistoryIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "History",
};

export default function HistoryPage() {
  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">History</h1>
          <p className="text-muted">Browse your past check-ins and entries.</p>
        </div>
        <EmptyState
          icon={HistoryIcon}
          title="History coming soon"
          description="Search, filter, and browse all your past resistance data. Built in Phase 5."
        />
      </div>
    </PageTransition>
  );
}

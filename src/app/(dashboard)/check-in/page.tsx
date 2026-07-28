import type { Metadata } from "next";
import { PageTransition } from "@/components/animations";
import { CheckInForm } from "@/features/resistance/components/CheckInForm";

export const metadata: Metadata = {
  title: "Resistance Check-in",
  description: "Log your daily resistance and uncover patterns.",
  alternates: {
    canonical: "/check-in",
  },
};

export default function CheckInPage() {
  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Resistance Check-in</h1>
          <p className="text-muted">Log what&apos;s blocking you today.</p>
        </div>
        <div className="bg-surface-0 border border-border/50 rounded-xl p-6 sm:p-8">
          <CheckInForm />
        </div>
      </div>
    </PageTransition>
  );
}

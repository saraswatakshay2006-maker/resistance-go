import type { Metadata } from "next";
import { PageTransition } from "@/components/animations";
import { EmptyState } from "@/components/shared";
import { Settings as SettingsIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Settings",
};

export default function SettingsPage() {
  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted">Customize your experience.</p>
        </div>
        <EmptyState
          icon={SettingsIcon}
          title="Settings coming soon"
          description="Theme preferences, notifications, data export, and more. Built in Phase 7."
        />
      </div>
    </PageTransition>
  );
}

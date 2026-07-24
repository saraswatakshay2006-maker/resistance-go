import type { Metadata } from "next";
import { PageTransition } from "@/components/animations";
import { EmptyState } from "@/components/shared";
import { User } from "lucide-react";

export const metadata: Metadata = {
  title: "Profile",
};

export default function ProfilePage() {
  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Profile</h1>
          <p className="text-muted">Your account and statistics.</p>
        </div>
        <EmptyState
          icon={User}
          title="Profile coming soon"
          description="View and edit your profile, see lifetime stats, and manage your account. Built in Phase 7."
        />
      </div>
    </PageTransition>
  );
}

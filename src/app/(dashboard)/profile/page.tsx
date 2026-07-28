import type { Metadata } from "next";
import { PageTransition } from "@/components/animations";
import { ProfileForm } from "@/features/settings/components/ProfileForm";
import { getProfileAction } from "@/features/settings/actions";

export const metadata: Metadata = {
  title: "Profile",
  description: "Manage your user profile and personal information.",
  alternates: {
    canonical: "/profile",
  },
};

export default async function ProfilePage() {
  const { data } = await getProfileAction();
  
  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Profile</h1>
          <p className="text-muted">Manage your personal information.</p>
        </div>
        
        <div className="bg-surface-0 border border-border/50 rounded-xl p-6 sm:p-8">
          <ProfileForm initialData={data ? { fullName: data.full_name, timezone: data.timezone } : null} />
        </div>
      </div>
    </PageTransition>
  );
}

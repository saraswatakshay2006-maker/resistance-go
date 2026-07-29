import type { Metadata } from "next";
import { PageTransition } from "@/components/animations";
import { SettingsForm } from "@/features/settings/components/SettingsForm";
import { getSettingsAction } from "@/features/settings/actions";

export const metadata: Metadata = {
  title: "Settings",
  description: "Configure your Resistance Go preferences.",
  alternates: {
    canonical: "/settings",
  },
};

export default async function SettingsPage() {
  const { data } = await getSettingsAction();
  
  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted">Customize your Resistance Go experience.</p>
        </div>
        
        <div className="bg-surface-0 border border-border/50 rounded-xl p-6 sm:p-8">
          <SettingsForm initialData={data ? {
            theme: data.theme,
            notificationsEnabled: data.notifications_enabled,
            dailyReminderTime: data.daily_reminder_time,
            weeklyReportEnabled: data.weekly_report_enabled
          } : null} />
        </div>
      </div>
    </PageTransition>
  );
}

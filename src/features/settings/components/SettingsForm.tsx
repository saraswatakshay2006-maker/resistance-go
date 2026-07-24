"use client";

import { useTransition, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { settingsSchema, type SettingsFormData } from "@/schemas";
import { updateSettingsAction } from "../actions";

export function SettingsForm({ initialData }: { initialData: SettingsFormData | null }) {
  const [isPending, startTransition] = useTransition();
  const [msg, setMsg] = useState<{ type: 'error' | 'success', text: string } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    defaultValues: initialData || {
      theme: "system",
      notificationsEnabled: false,
      dailyReminderTime: "09:00",
      weeklyReportEnabled: false,
    },
  });

  const onSubmit = (data: SettingsFormData) => {
    setMsg(null);
    startTransition(async () => {
      const result = await updateSettingsAction(data);
      if (result?.error) {
        setMsg({ type: 'error', text: result.error });
      } else if (result?.success) {
        setMsg({ type: 'success', text: "Settings updated successfully." });
      }
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-xl">
      {msg && (
        <div className={`p-3 text-sm rounded-lg ${msg.type === 'error' ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-green-500/10 text-green-500 border border-green-500/20'}`}>
          {msg.text}
        </div>
      )}

      <div className="space-y-2">
        <label htmlFor="theme" className="block text-sm font-medium">
          App Theme
        </label>
        <select
          {...register("theme")}
          id="theme"
          className="w-full rounded-lg border border-border bg-surface-1 px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary appearance-none"
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="system">System Default</option>
        </select>
      </div>

      <div className="space-y-4 pt-4 border-t border-border/50">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Enable Notifications</p>
            <p className="text-xs text-muted-foreground">Receive push notifications for check-ins.</p>
          </div>
          <input type="checkbox" {...register("notificationsEnabled")} className="w-5 h-5 accent-primary" />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Weekly Report</p>
            <p className="text-xs text-muted-foreground">Get a weekly email of your resistance patterns.</p>
          </div>
          <input type="checkbox" {...register("weeklyReportEnabled")} className="w-5 h-5 accent-primary" />
        </div>
      </div>

      <div className="space-y-2 pt-4 border-t border-border/50">
        <label htmlFor="dailyReminderTime" className="block text-sm font-medium">
          Daily Reminder Time
        </label>
        <input
          {...register("dailyReminderTime")}
          id="dailyReminderTime"
          type="time"
          className="w-full rounded-lg border border-border bg-surface-1 px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary max-w-[200px]"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-primary/90 disabled:opacity-50"
      >
        {isPending ? "Saving..." : "Save Settings"}
      </button>
    </form>
  );
}

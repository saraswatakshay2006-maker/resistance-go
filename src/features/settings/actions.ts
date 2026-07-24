"use server";

import { revalidatePath } from "next/cache";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { profileSchema, settingsSchema, type ProfileFormData, type SettingsFormData } from "@/schemas";

export async function getProfileAction() {
  const supabase = await getSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) return { data: null };

  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("user_id", authData.user.id)
    .single();

  if (!data) {
    const { data: newProfile } = await supabase
      .from("profiles")
      .insert({
        user_id: authData.user.id,
        full_name: authData.user.user_metadata?.full_name || "Resistance Fighter",
      })
      .select("*")
      .single();
    return { data: newProfile };
  }

  return { data };
}

export async function updateProfileAction(data: ProfileFormData) {
  const result = profileSchema.safeParse(data);
  if (!result.success) return { error: "Invalid data" };

  const supabase = await getSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) return { error: "Not logged in" };

  const { error } = await supabase
    .from("profiles")
    .upsert({
      user_id: authData.user.id,
      full_name: data.fullName,
      timezone: data.timezone,
    }, { onConflict: 'user_id' });

  if (error) return { error: error.message };

  revalidatePath("/profile");
  return { success: true };
}

export async function getSettingsAction() {
  const supabase = await getSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) return { data: null };

  const { data } = await supabase
    .from("settings")
    .select("*")
    .eq("user_id", authData.user.id)
    .single();

  return { data };
}

export async function updateSettingsAction(data: SettingsFormData) {
  const result = settingsSchema.safeParse(data);
  if (!result.success) return { error: "Invalid data" };

  const supabase = await getSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) return { error: "Not logged in" };

  const { error } = await supabase
    .from("settings")
    .upsert({
      user_id: authData.user.id,
      theme: data.theme,
      notifications_enabled: data.notificationsEnabled,
      daily_reminder_time: data.dailyReminderTime,
      weekly_report_enabled: data.weeklyReportEnabled,
    }, { onConflict: 'user_id' });

  if (error) return { error: error.message };

  revalidatePath("/settings");
  return { success: true };
}

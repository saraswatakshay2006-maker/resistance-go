"use server";

import { revalidatePath } from "next/cache";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { computeCurrent } from "@/features/gamification/circuit-math";

export async function setVoltageAction(voltage: number) {
  const supabase = await getSupabaseServerClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (authError || !authData.user) {
    return { error: "Not authenticated" };
  }

  // Ensure 0-10 bounds
  const safeVoltage = Math.max(0, Math.min(10, voltage));

  // Get current resistance to compute new current
  const { data: profile } = await supabase
    .from("profiles")
    .select("resistance_ohms")
    .eq("user_id", authData.user.id)
    .single();

  const resistance = profile?.resistance_ohms || 1.0;
  const newCurrent = computeCurrent(safeVoltage, resistance);

  const { error } = await supabase
    .from("profiles")
    .update({ 
      voltage: safeVoltage,
      current_output: newCurrent
    })
    .eq("user_id", authData.user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  return { success: true };
}

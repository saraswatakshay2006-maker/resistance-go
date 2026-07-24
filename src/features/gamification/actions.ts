"use server";

import { getSupabaseServerClient } from "@/lib/supabase/server";

const XP_LEVEL_BASE = 100;
const XP_LEVEL_MULTIPLIER = 1.5;

function calculateLevel(xp: number): number {
  let level = 1;
  let requiredXp = XP_LEVEL_BASE;
  let currentXp = xp;

  while (currentXp >= requiredXp) {
    currentXp -= requiredXp;
    level++;
    requiredXp = Math.floor(requiredXp * XP_LEVEL_MULTIPLIER);
  }
  return level;
}

export async function addXPAction(amount: number) {
  const supabase = await getSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) return { error: "Not logged in" };

  // Fetch current profile
  let { data: profile } = await supabase
    .from("profiles")
    .select("xp, level, current_streak, last_active_date")
    .eq("user_id", authData.user.id)
    .single();

  if (!profile) {
    // Auto-create if it doesn't exist
    const { data: newProfile } = await supabase
      .from("profiles")
      .insert({
        user_id: authData.user.id,
        full_name: authData.user.user_metadata?.full_name || "Resistance Fighter",
      })
      .select("xp, level, current_streak, last_active_date")
      .single();
    profile = newProfile;
  }
  
  if (!profile) return { error: "Profile could not be created" };

  // Add XP
  const newXp = (profile.xp || 0) + amount;
  const newLevel = calculateLevel(newXp);
  const leveledUp = newLevel > (profile.level || 1);

  // Update profile
  await supabase
    .from("profiles")
    .update({ xp: newXp, level: newLevel })
    .eq("user_id", authData.user.id);

  return { success: true, leveledUp, newLevel, newXp };
}

export async function updateStreakAction() {
  const supabase = await getSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) return { error: "Not logged in" };

  let { data: profile } = await supabase
    .from("profiles")
    .select("current_streak, highest_streak, last_active_date")
    .eq("user_id", authData.user.id)
    .single();

  if (!profile) {
    // Auto-create if it doesn't exist
    const { data: newProfile } = await supabase
      .from("profiles")
      .insert({
        user_id: authData.user.id,
        full_name: authData.user.user_metadata?.full_name || "Resistance Fighter",
      })
      .select("current_streak, highest_streak, last_active_date")
      .single();
    profile = newProfile;
  }

  if (!profile) return { error: "Profile could not be created" };

  const today = new Date().toISOString().split("T")[0];
  const lastActive = profile.last_active_date;

  let newStreak = profile.current_streak || 0;

  if (lastActive === today) {
    // Already active today, do nothing
    return { success: true, streak: newStreak };
  }

  if (lastActive) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split("T")[0];

    if (lastActive === yesterdayStr) {
      newStreak += 1;
    } else {
      newStreak = 1; // Streak broken
    }
  } else {
    newStreak = 1; // First day
  }

  const newHighest = Math.max(newStreak, profile.highest_streak || 0);

  await supabase
    .from("profiles")
    .update({ 
      current_streak: newStreak, 
      highest_streak: newHighest, 
      last_active_date: today 
    })
    .eq("user_id", authData.user.id);

  return { success: true, streak: newStreak };
}

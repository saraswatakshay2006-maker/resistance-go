"use server";

import { revalidatePath } from "next/cache";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { journalSchema, type JournalFormData } from "@/schemas";

export async function createJournalAction(data: JournalFormData) {
  const result = journalSchema.safeParse(data);
  if (!result.success) {
    return { error: "Invalid form data", fieldErrors: result.error.flatten().fieldErrors };
  }

  const supabase = await getSupabaseServerClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (authError || !authData.user) {
    return { error: "You must be logged in to post a journal entry." };
  }

  const { error } = await supabase.from("journals").insert({
    user_id: authData.user.id,
    content: data.content,
    mood: data.mood || null,
    tags: data.tags || [],
  });

  if (error) {
    return { error: error.message };
  }

  // Gamification: Add XP
  const { addXPAction } = await import("@/features/gamification/actions");
  const gamification = await addXPAction(15); // +15 XP for journaling

  revalidatePath("/reflection");
  return { success: true, gamification };
}

export async function getJournalsAction(limit: number = 20) {
  const supabase = await getSupabaseServerClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (authError || !authData.user) {
    return { data: null, error: "Not authenticated" };
  }

  const { data, error } = await supabase
    .from("journals")
    .select("*")
    .eq("user_id", authData.user.id)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    return { data: null, error: error.message };
  }

  return { data, error: null };
}

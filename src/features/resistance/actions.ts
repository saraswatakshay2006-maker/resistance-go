"use server";

import { revalidatePath } from "next/cache";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { checkinSchema, type CheckinFormData, taskSchema, type TaskFormData } from "@/schemas";

export async function createCheckInAction(data: CheckinFormData) {
  const result = checkinSchema.safeParse(data);
  if (!result.success) {
    return { error: "Invalid form data", fieldErrors: result.error.flatten().fieldErrors };
  }

  const supabase = await getSupabaseServerClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (authError || !authData.user) {
    return { error: "You must be logged in to check in." };
  }

  const { error } = await supabase.from("check_ins").insert({
    user_id: authData.user.id,
    intensity: data.intensity,
    categories: data.categories,
    note: data.note || null,
    context: data.context || null,
  });

  if (error) {
    return { error: error.message };
  }

  // Gamification: Add XP and update streak
  const { addXPAction, updateStreakAction } = await import("@/features/gamification/actions");
  await updateStreakAction();
  const gamification = await addXPAction(10); // +10 XP for checking in

  // Circuit Physics: Update rolling resistance
  const { computeResistance, computeCurrent } = await import("@/features/gamification/circuit-math");
  
  // Get recent check-ins for the last 7 days
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  
  const { data: recentCheckIns } = await supabase
    .from("check_ins")
    .select("intensity")
    .eq("user_id", authData.user.id)
    .gte("created_at", sevenDaysAgo.toISOString());

  const newResistance = computeResistance(recentCheckIns || []);
  
  // Get current voltage from profile to compute current
  const { data: profile } = await supabase
    .from("profiles")
    .select("voltage")
    .eq("user_id", authData.user.id)
    .single();
    
  const voltage = profile?.voltage || 5.0;
  const newCurrent = computeCurrent(voltage, newResistance);
  
  // Update profile with circuit values
  await supabase
    .from("profiles")
    .update({ 
      resistance_ohms: newResistance,
      current_output: newCurrent
    })
    .eq("user_id", authData.user.id);

  revalidatePath("/", "layout");
  return { success: true, gamification };
}

export async function getRecentCheckInsAction(limit: number = 10) {
  const supabase = await getSupabaseServerClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (authError || !authData.user) {
    return { data: null, error: "Not authenticated" };
  }

  const { data, error } = await supabase
    .from("check_ins")
    .select("*")
    .eq("user_id", authData.user.id)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    return { data: null, error: error.message };
  }

  return { data, error: null };
}

export async function createTaskAction(data: TaskFormData) {
  const result = taskSchema.safeParse(data);
  if (!result.success) {
    return { error: "Invalid form data", fieldErrors: result.error.flatten().fieldErrors };
  }

  const supabase = await getSupabaseServerClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (authError || !authData.user) {
    return { error: "You must be logged in to create a task." };
  }

  const { data: newTask, error } = await supabase.from("tasks").insert({
    user_id: authData.user.id,
    title: data.title,
    description: data.description || null,
    priority: data.priority,
    status: "pending",
  }).select("id").single();

  if (error) {
    return { error: error.message };
  }

  // Parallel-Self: Simulate that Parallel-You completed this task immediately
  await supabase.from("parallel_self_events").insert({
    user_id: authData.user.id,
    task_id: newTask.id,
    parallel_completed_at: new Date().toISOString()
  });

  revalidatePath("/break-resistance");
  return { success: true };
}

export async function getTasksAction() {
  const supabase = await getSupabaseServerClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (authError || !authData.user) {
    return { data: null, error: "Not authenticated" };
  }

  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .eq("user_id", authData.user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return { data: null, error: error.message };
  }

  return { data, error: null };
}

export async function completeTaskAction(taskId: string, currentStatus: string) {
  const supabase = await getSupabaseServerClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (authError || !authData.user) {
    return { error: "Not authenticated" };
  }

  const newStatus = currentStatus === "completed" ? "pending" : "completed";
  const now = new Date().toISOString();
  
  const { error } = await supabase
    .from("tasks")
    .update({ 
      status: newStatus,
      completed_at: newStatus === "completed" ? now : null 
    })
    .eq("id", taskId);

  if (error) {
    return { error: error.message };
  }

  // Parallel-Self: Update real_completed_at
  await supabase
    .from("parallel_self_events")
    .update({
      real_completed_at: newStatus === "completed" ? now : null
    })
    .eq("task_id", taskId);

  let gamification = null;
  if (newStatus === "completed") {
    // Gamification: Add XP for completing a task
    const { addXPAction } = await import("@/features/gamification/actions");
    gamification = await addXPAction(25); // +25 XP
    
    // Circuit Physics: Completing a task actively "breaks" resistance
    const { data: profile } = await supabase
      .from("profiles")
      .select("resistance_ohms, voltage")
      .eq("user_id", authData.user.id)
      .single();
      
    if (profile) {
      const { computeCurrent } = await import("@/features/gamification/circuit-math");
      const currentRes = profile.resistance_ohms || 1.0;
      // Lower resistance by 0.5 ohms (minimum 1.0) for taking action
      const newResistance = Math.max(1.0, currentRes - 0.5);
      const newCurrent = computeCurrent(profile.voltage || 5.0, newResistance);
      
      await supabase
        .from("profiles")
        .update({ 
          resistance_ohms: newResistance,
          current_output: newCurrent
        })
        .eq("user_id", authData.user.id);
    }
  }

  // Revalidate entire layout so the Dashboard updates XP, Level, and Circuit values immediately
  revalidatePath("/", "layout");
  return { success: true, gamification };
}

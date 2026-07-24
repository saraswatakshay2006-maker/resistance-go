"use server";

import { getSupabaseServerClient } from "@/lib/supabase/server";

export async function getTodayComparisonAction() {
  const supabase = await getSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  
  if (!authData.user) return { data: null };

  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);

  // Parallel completions today
  const { count: parallelCount } = await supabase
    .from("parallel_self_events")
    .select("id", { count: "exact" })
    .eq("user_id", authData.user.id)
    .gte("parallel_completed_at", todayStart.toISOString());

  // Real completions today
  const { count: realCount } = await supabase
    .from("parallel_self_events")
    .select("id", { count: "exact" })
    .eq("user_id", authData.user.id)
    .gte("real_completed_at", todayStart.toISOString());

  return { 
    data: { 
      parallel: parallelCount || 0, 
      real: realCount || 0 
    } 
  };
}

export async function getDivergenceDataAction() {
  const supabase = await getSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  
  if (!authData.user) return { data: null };

  const { data, error } = await supabase
    .from("parallel_self_events")
    .select(`
      id,
      parallel_completed_at,
      real_completed_at,
      divergence_days,
      tasks ( title )
    `)
    .eq("user_id", authData.user.id)
    .order("parallel_completed_at", { ascending: true });

  if (error) return { error: error.message };

  return { data };
}

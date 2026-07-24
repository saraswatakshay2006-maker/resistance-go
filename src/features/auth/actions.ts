"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { loginSchema, registerSchema, LoginFormData, RegisterFormData } from "@/schemas";

export async function loginAction(data: LoginFormData) {
  const result = loginSchema.safeParse(data);
  if (!result.success) {
    return { error: "Invalid form data", fieldErrors: result.error.flatten().fieldErrors };
  }

  const supabase = await getSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: data.email,
    password: data.password,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function registerAction(data: RegisterFormData) {
  const result = registerSchema.safeParse(data);
  if (!result.success) {
    return { error: "Invalid form data", fieldErrors: result.error.flatten().fieldErrors };
  }

  const supabase = await getSupabaseServerClient();
  const { error } = await supabase.auth.signUp({
    email: data.email,
    password: data.password,
    options: {
      data: {
        full_name: data.fullName,
      },
    },
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function logoutAction() {
  const supabase = await getSupabaseServerClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/login");
}

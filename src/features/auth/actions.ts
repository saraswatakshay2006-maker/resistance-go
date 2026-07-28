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
  const { data: authData, error } = await supabase.auth.signUp({
    email: data.email,
    password: data.password,
    options: {
      data: {
        full_name: data.fullName,
      },
    },
  });

  console.log("[registerAction] Supabase response:", { authData, error });

  if (error) {
    let errorMessage = typeof error.message === 'string' ? error.message : JSON.stringify(error);
    
    // Supabase sometimes returns an empty object string "{}" for internal 500 errors (e.g. rate limit/trigger issues)
    if (errorMessage === "{}" || errorMessage === "{}") {
      errorMessage = "An internal server error occurred during signup. If you just disabled email verification, this may be a Supabase limitation. Please try again or re-enable verification.";
    }
    
    return { error: errorMessage };
  }

  if (!authData.session) {
    return { success: true, message: "Please check your email to verify your account." };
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

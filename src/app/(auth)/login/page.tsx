import { LoginForm } from "@/features/auth/components/LoginForm";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your Resistance Go account",
  alternates: {
    canonical: "/login",
  },
};

export default function LoginPage() {
  return (
    <div>
      {/* Mobile logo */}
      <div className="mb-8 text-center lg:hidden">
        <h1 className="text-2xl font-bold">Resistance Go</h1>
        <p className="text-sm text-muted">
          Don&apos;t manage tasks. Understand resistance.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight">Welcome back</h2>
        <p className="mt-1 text-sm text-muted">
          Sign in to continue your resistance journey
        </p>
      </div>

      <LoginForm />

      <p className="mt-6 text-center text-sm text-muted">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-medium text-primary hover:text-primary-hover"
        >
          Create one
        </Link>
      </p>
    </div>
  );
}

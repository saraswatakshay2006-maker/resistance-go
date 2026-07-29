import { RegisterForm } from "@/features/auth/components/RegisterForm";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create your Resistance Go account and start understanding your resistance patterns",
  alternates: {
    canonical: "/register",
  },
};

export default function RegisterPage() {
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
        <h2 className="text-2xl font-bold tracking-tight">Create account</h2>
        <p className="mt-1 text-sm text-muted">
          Start understanding what holds you back
        </p>
      </div>

      <RegisterForm />

      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-primary hover:text-primary-hover"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}

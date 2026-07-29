import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Forgot Password",
  description: "Recover your Resistance Go account",
  alternates: {
    canonical: "/forgot-password",
  },
};

export default function ForgotPasswordPage() {
  return (
    <div>
      <Link
        href="/login"
        className="mb-6 inline-flex items-center gap-1 text-sm text-muted hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to sign in
      </Link>

      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight">Reset password</h2>
        <p className="mt-1 text-sm text-muted">
          Enter your email and we&apos;ll send you a reset link
        </p>
      </div>

      {/* Forgot password form placeholder — Phase 2 */}
      <div className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="email" className="block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            className="w-full rounded-lg border border-border bg-surface-1 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            aria-label="Email address"
          />
        </div>

        <button
          type="button"
          className="w-full rounded-lg bg-gradient-to-r from-primary to-secondary py-2.5 text-sm font-semibold text-white transition-all hover:shadow-glow focus-ring"
        >
          Send reset link
        </button>
      </div>
    </div>
  );
}

import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create your Resistance OS account and start understanding your resistance patterns",
};

export default function RegisterPage() {
  return (
    <div>
      {/* Mobile logo */}
      <div className="mb-8 text-center lg:hidden">
        <h1 className="text-2xl font-bold">Resistance OS</h1>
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

      {/* Register form placeholder — will be implemented in Phase 2 */}
      <div className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="fullName" className="block text-sm font-medium">
            Full name
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="Your full name"
            className="w-full rounded-lg border border-border bg-surface-1 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            aria-label="Full name"
          />
        </div>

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

        <div className="space-y-2">
          <label htmlFor="password" className="block text-sm font-medium">
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="At least 8 characters"
            className="w-full rounded-lg border border-border bg-surface-1 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            aria-label="Password"
          />
          <p className="text-xs text-muted-foreground">
            Must contain uppercase, lowercase, and a number
          </p>
        </div>

        <div className="space-y-2">
          <label htmlFor="confirmPassword" className="block text-sm font-medium">
            Confirm password
          </label>
          <input
            id="confirmPassword"
            type="password"
            placeholder="Confirm your password"
            className="w-full rounded-lg border border-border bg-surface-1 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            aria-label="Confirm password"
          />
        </div>

        <button
          type="button"
          className="w-full rounded-lg bg-gradient-to-r from-primary to-secondary py-2.5 text-sm font-semibold text-white transition-all hover:shadow-glow focus-ring"
        >
          Create account
        </button>
      </div>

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

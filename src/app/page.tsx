import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Activity,
  Zap,
  BarChart3,
  Shield,
  Brain,
  Target,
  TrendingUp,
} from "lucide-react";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home | Resistance Go",
  description: "A new approach to productivity. Understand your resistance and break through it.",
  alternates: {
    canonical: "/",
  },
};

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background gradient orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute -right-40 top-1/3 h-[400px] w-[400px] rounded-full bg-secondary/5 blur-[120px]" />
        <div className="absolute -bottom-40 left-1/3 h-[500px] w-[500px] rounded-full bg-accent/5 blur-[120px]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 md:px-12" aria-label="Landing navigation">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-primary to-secondary">
            <Image src="/logo.png" alt="Resistance Go Logo" width={36} height={36} className="h-full w-full object-cover" />
          </div>
          <span className="text-lg font-bold tracking-tight">Resistance Go</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-lg px-4 py-2 text-sm font-medium text-muted transition-colors hover:text-foreground focus-ring"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover focus-ring"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 mx-auto max-w-5xl px-6 pb-20 pt-20 text-center md:pt-32">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface-1/50 px-4 py-1.5 text-xs font-medium text-muted backdrop-blur-sm">
          <span className="flex h-1.5 w-1.5 rounded-full bg-success" />
          A new approach to productivity
        </div>

        {/* Headline */}
        <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Don&apos;t manage tasks.
          <br />
          <span className="gradient-text">Understand resistance.</span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mb-10 max-w-2xl text-lg text-muted sm:text-xl">
          Traditional productivity apps ask what you need to do.
          <br className="hidden sm:block" />
          Resistance Go asks{" "}
          <span className="font-medium text-foreground">
            what is stopping you from making progress.
          </span>
        </p>

        {/* CTAs */}
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/register"
            className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-8 py-3.5 text-sm font-semibold text-white transition-all hover:shadow-glow-strong focus-ring"
          >
            Start Understanding
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="#features"
            className="rounded-xl border border-border bg-surface-1/50 px-8 py-3.5 text-sm font-semibold text-foreground backdrop-blur-sm transition-colors hover:bg-surface-2 focus-ring"
          >
            See how it works
          </Link>
        </div>

        {/* Dashboard preview placeholder */}
        <div className="mt-20">
          <div className="gradient-border mx-auto max-w-4xl overflow-hidden rounded-2xl">
            <div className="relative aspect-[16/10] bg-surface-1/60 backdrop-blur-xl">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary">
                    <Brain className="h-8 w-8 text-white" />
                  </div>
                  <p className="text-lg font-semibold text-foreground">
                    Your Resistance Dashboard
                  </p>
                  <p className="text-sm text-muted">
                    Sign up to see your personal insights
                  </p>
                </div>
              </div>
              {/* Decorative grid */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Built for <span className="gradient-text">self-awareness</span>
          </h2>
          <p className="mx-auto max-w-xl text-muted">
            Every feature is designed to help you understand the patterns behind
            your procrastination, not just push you to do more.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="glass-card group p-6 transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl"
                style={{ backgroundColor: `${feature.color}15` }}
              >
                <feature.icon
                  className="h-6 w-6"
                  style={{ color: feature.color }}
                />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center">
        <div className="glass-card overflow-hidden p-12">
          {/* Background gradient */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" aria-hidden="true" />
          <div className="relative">
            <h2 className="mb-4 text-3xl font-bold tracking-tight">
              Ready to understand your resistance?
            </h2>
            <p className="mx-auto mb-8 max-w-lg text-muted">
              Join Resistance Go and start building self-awareness around what
              holds you back. It takes less than 2 minutes.
            </p>
            <Link
              href="/register"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-8 py-3.5 text-sm font-semibold text-white transition-all hover:shadow-glow-strong focus-ring"
            >
              Create free account
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border px-6 py-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted">
            <Image src="/logo.png" alt="Logo" width={16} height={16} className="h-4 w-4 rounded-sm" />
            <span>Resistance Go</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Built with intention. Not another productivity app.
          </p>
        </div>
      </footer>
    </div>
  );
}

const features = [
  {
    title: "Daily Resistance Check-in",
    description:
      "Log what's blocking you each day. Not what you did — what stopped you. Rate intensity and identify patterns over time.",
    icon: Activity,
    color: "#7c3aed",
  },
  {
    title: "Break Resistance",
    description:
      "When you feel stuck, break the resistance into smaller steps. Decompose the block into actionable pieces you can handle.",
    icon: Zap,
    color: "#f59e0b",
  },
  {
    title: "Pattern Analytics",
    description:
      "See which types of resistance hit you hardest, when they occur, and how they change. Data-driven self-awareness.",
    icon: BarChart3,
    color: "#3b82f6",
  },
  {
    title: "Resistance Score",
    description:
      "A daily score reflecting your resistance level. Track how it fluctuates and what influences it over weeks and months.",
    icon: Target,
    color: "#10b981",
  },
  {
    title: "Behavioral Streaks",
    description:
      "Build consistency in checking in with yourself. Not a streak of productivity — a streak of self-awareness.",
    icon: TrendingUp,
    color: "#ec4899",
  },
  {
    title: "Protected Reflection",
    description:
      "Your data stays private and secure. Journal freely with end-to-end privacy and fine-grained access controls.",
    icon: Shield,
    color: "#6366f1",
  },
] as const;

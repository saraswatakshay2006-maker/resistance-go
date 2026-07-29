import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="relative flex min-h-screen">
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-1/2 lg:flex-col lg:items-center lg:justify-center lg:bg-surface-0 lg:px-12">
        {/* Decorative background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -left-20 top-1/4 h-[400px] w-[400px] rounded-full bg-primary/5 blur-[100px]" />
          <div className="absolute -right-20 bottom-1/4 h-[300px] w-[300px] rounded-full bg-secondary/5 blur-[100px]" />
        </div>

        <div className="relative max-w-md text-center">
          <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-secondary shadow-lg">
            <Image src="/logo.png" alt="Logo" width={64} height={64} className="h-full w-full object-cover" />
          </div>
          <h1 className="mb-4 text-3xl font-bold tracking-tight">
            Resistance Go
          </h1>
          <p className="text-lg text-muted">
            Don&apos;t manage tasks.
            <br />
            <span className="gradient-text font-semibold">
              Understand resistance.
            </span>
          </p>
          <div className="mt-12 space-y-4">
            {insights.map((insight) => (
              <div
                key={insight}
                className="glass-card px-5 py-3 text-left text-sm text-muted"
              >
                {insight}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex w-full flex-col items-center justify-center px-6 py-12 lg:w-1/2">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}

const insights = [
  "💡 \"The resistance you feel is not the enemy — it's the signal.\"",
  "📊 Track patterns, not just tasks. Understand what blocks you.",
  "🔥 Build streaks of self-awareness, not just productivity.",
] as const;

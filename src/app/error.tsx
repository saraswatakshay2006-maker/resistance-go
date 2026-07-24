"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="text-center">
        <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-destructive/10">
          <AlertTriangle className="h-10 w-10 text-destructive" />
        </div>
        <h1 className="mb-2 text-4xl font-bold tracking-tight">500</h1>
        <p className="mb-2 text-xl font-semibold text-foreground">
          Something went wrong
        </p>
        <p className="mb-8 max-w-md text-muted">
          An unexpected error occurred. Our team has been notified. Please try
          again or refresh the page.
        </p>
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-xl bg-surface-2 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface-3 focus-ring"
        >
          <RefreshCw className="h-4 w-4" />
          Try again
        </button>
      </div>
    </div>
  );
}

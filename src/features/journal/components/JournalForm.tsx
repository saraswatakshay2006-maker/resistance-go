"use client";

import { useTransition, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { journalSchema, type JournalFormData } from "@/schemas";
import { createJournalAction } from "../actions";
import { fireConfetti } from "@/lib/confetti";

export function JournalForm() {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<JournalFormData>({
    resolver: zodResolver(journalSchema),
    defaultValues: {
      content: "",
      mood: 3,
      tags: [],
    },
  });

  const onSubmit = (data: JournalFormData) => {
    setError(null);
    setSuccess(false);
    startTransition(async () => {
      const result = await createJournalAction(data);
      if (result?.error) {
        setError(result.error);
      } else if (result?.success) {
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
        reset();
        if (result.gamification) {
          fireConfetti(result.gamification.leveledUp);
        } else {
          fireConfetti(false);
        }
      }
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl">
      {error && (
        <div className="p-3 text-sm rounded-lg bg-red-500/10 text-red-500 border border-red-500/20">
          {error}
        </div>
      )}
      {success && (
        <div className="p-3 text-sm rounded-lg bg-green-500/10 text-green-500 border border-green-500/20">
          Journal entry saved! +15 XP
        </div>
      )}

      <div className="space-y-2">
        <label htmlFor="content" className="block text-sm font-medium">
          What's on your mind?
        </label>
        <textarea
          {...register("content")}
          id="content"
          rows={5}
          placeholder="Reflect on your resistance, write down your thoughts..."
          className="w-full rounded-lg border border-border bg-surface-1 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none"
        />
        {errors.content && (
          <p className="text-xs text-red-500">{errors.content.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">
          Current Mood (1-5)
        </label>
        <input
          type="range"
          min="1"
          max="5"
          step="1"
          {...register("mood", { valueAsNumber: true })}
          className="w-full accent-primary"
        />
        {errors.mood && (
          <p className="text-xs text-red-500">{errors.mood.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-gradient-to-r from-primary to-secondary px-6 py-2.5 text-sm font-semibold text-white transition-all hover:shadow-glow focus-ring disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending ? "Saving..." : "Save Entry"}
      </button>
    </form>
  );
}

"use client";

import { useTransition, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { checkinSchema, type CheckinFormData } from "@/schemas";
import { createCheckInAction } from "../actions";
import { Loader2 } from "lucide-react";
import { fireConfetti } from "@/lib/confetti";

const defaultCategories = [
  "Procrastination",
  "Fear of Failure",
  "Perfectionism",
  "Distraction",
  "Fatigue",
  "Overwhelm",
  "Self-Doubt",
  "Lack of Clarity",
];

export function CheckInForm() {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<CheckinFormData>({
    resolver: zodResolver(checkinSchema),
    defaultValues: {
      intensity: 5,
      categories: [],
    },
  });

  const selectedCategories = watch("categories");
  const currentIntensity = watch("intensity");

  const toggleCategory = (category: string) => {
    const current = selectedCategories || [];
    if (current.includes(category)) {
      setValue("categories", current.filter((c) => c !== category), { shouldValidate: true });
    } else {
      if (current.length < 3) {
        setValue("categories", [...current, category], { shouldValidate: true });
      }
    }
  };

  const onSubmit = (data: CheckinFormData) => {
    setError(null);
    setSuccess(false);
    
    startTransition(async () => {
      const result = await createCheckInAction(data);
      if (result.error) {
        setError(result.error);
      } else {
        reset();
        setSuccess(true);
        if (result.gamification) {
          fireConfetti(result.gamification.leveledUp);
        } else {
          fireConfetti(false);
        }
        setTimeout(() => setSuccess(false), 3000);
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
          Check-in saved! +10 XP
        </div>
      )}

      {/* Intensity Slider */}
      <div className="space-y-4">
        <div className="flex justify-between items-end">
          <label className="block text-sm font-medium">
            Resistance Intensity
          </label>
          <span className="text-2xl font-bold text-primary">{currentIntensity}</span>
        </div>
        <input
          type="range"
          min="1"
          max="10"
          step="1"
          {...register("intensity", { valueAsNumber: true })}
          className="w-full accent-primary"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Mild friction (1)</span>
          <span>Paralyzing block (10)</span>
        </div>
        {errors.intensity && (
          <p className="text-xs text-red-500">{errors.intensity.message}</p>
        )}
      </div>

      {/* Categories Selection */}
      <div className="space-y-3">
        <label className="block text-sm font-medium">Categories</label>
        <p className="text-xs text-muted-foreground mb-2">Select all that apply</p>
        <div className="flex flex-wrap gap-2">
          {defaultCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => toggleCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                selectedCategories.includes(cat)
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-surface-1 border-border text-foreground hover:bg-surface-2"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        {errors.categories && (
          <p className="text-xs text-red-500">{errors.categories.message}</p>
        )}
      </div>

      {/* Note & Context */}
      <div className="space-y-4 pt-4 border-t border-border/50">
        <div className="space-y-2">
          <label htmlFor="context" className="block text-sm font-medium">
            Context (What were you trying to do?)
          </label>
          <input
            {...register("context")}
            id="context"
            type="text"
            placeholder="e.g. Starting the weekly report"
            className="w-full rounded-lg border border-border bg-surface-1 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
          {errors.context && (
            <p className="text-xs text-red-500">{errors.context.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="note" className="block text-sm font-medium">
            Notes (Optional thoughts)
          </label>
          <textarea
            {...register("note")}
            id="note"
            rows={4}
            placeholder="How does it feel in your body? What are the recurring thoughts?"
            className="w-full rounded-lg border border-border bg-surface-1 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none"
          />
          {errors.note && (
            <p className="text-xs text-red-500">{errors.note.message}</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-gradient-to-r from-primary to-secondary py-3 text-sm font-semibold text-white transition-all hover:shadow-glow focus-ring disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending ? "Logging Check-in..." : "Submit Check-in"}
      </button>
    </form>
  );
}

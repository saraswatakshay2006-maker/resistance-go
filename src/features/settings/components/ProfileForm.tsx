"use client";

import { useTransition, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileSchema, type ProfileFormData } from "@/schemas";
import { updateProfileAction } from "../actions";

export function ProfileForm({ initialData }: { initialData: ProfileFormData | null }) {
  const [isPending, startTransition] = useTransition();
  const [msg, setMsg] = useState<{ type: 'error' | 'success', text: string } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    mode: "onChange",
    defaultValues: {
      fullName: initialData?.fullName || "",
      timezone: initialData?.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone,
    },
  });

  const onSubmit = (data: ProfileFormData) => {
    setMsg(null);
    startTransition(async () => {
      const result = await updateProfileAction(data);
      if (result?.error) {
        setMsg({ type: 'error', text: result.error });
      } else if (result?.success) {
        setMsg({ type: 'success', text: "Profile updated successfully." });
      }
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-xl">
      {msg && (
        <div className={`p-3 text-sm rounded-lg ${msg.type === 'error' ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-green-500/10 text-green-500 border border-green-500/20'}`}>
          {msg.text}
        </div>
      )}

      <div className="space-y-2">
        <label htmlFor="fullName" className="block text-sm font-medium">
          Full Name
        </label>
        <input
          {...register("fullName")}
          id="fullName"
          type="text"
          className="w-full rounded-lg border border-border bg-surface-1 px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
        {errors.fullName && (
          <p className="text-xs text-red-500">{errors.fullName.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="timezone" className="block text-sm font-medium">
          Timezone
        </label>
        <input
          {...register("timezone")}
          id="timezone"
          type="text"
          className="w-full rounded-lg border border-border bg-surface-1 px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
        {errors.timezone && (
          <p className="text-xs text-red-500">{errors.timezone.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-primary/90 disabled:opacity-50"
      >
        {isPending ? "Saving..." : "Save Profile"}
      </button>
    </form>
  );
}

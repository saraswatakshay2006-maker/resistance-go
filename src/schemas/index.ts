import { z } from "zod";

/* ============================================================
   Authentication Schemas
   ============================================================ */

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    fullName: z
      .string()
      .min(1, "Full name is required")
      .min(2, "Name must be at least 2 characters")
      .max(100, "Name must be less than 100 characters")
      .regex(/^[a-zA-Z\s\-']+$/, "Name can only contain letters, spaces, hyphens, and apostrophes"),
    email: z
      .string()
      .min(1, "Email is required")
      .email("Please enter a valid email address"),
    password: z
      .string()
      .min(1, "Password is required")
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password must contain at least one uppercase letter, one lowercase letter, and one number"
      ),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
});

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(1, "Password is required")
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password must contain at least one uppercase letter, one lowercase letter, and one number"
      ),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

/* ============================================================
   Resistance Check-in Schemas
   ============================================================ */

export const checkinSchema = z.object({
  intensity: z
    .number()
    .min(1, "Intensity is required")
    .max(10, "Intensity must be between 1 and 10"),
  categories: z
    .array(z.string())
    .min(1, "Select at least one resistance category"),
  note: z
    .string()
    .max(1000, "Note must be less than 1000 characters")
    .optional()
    .or(z.literal("")),
  context: z
    .string()
    .max(500, "Context must be less than 500 characters")
    .optional()
    .or(z.literal("")),
});

export type CheckinFormData = z.infer<typeof checkinSchema>;

/* ============================================================
   Task Schemas
   ============================================================ */

export const taskSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(200, "Title must be less than 200 characters"),
  description: z
    .string()
    .max(1000, "Description must be less than 1000 characters")
    .optional()
    .or(z.literal("")),
  priority: z.enum(["low", "medium", "high", "critical"]),
});

export type TaskFormData = z.infer<typeof taskSchema>;

/* ============================================================
   Journal Schemas
   ============================================================ */

export const journalSchema = z.object({
  content: z
    .string()
    .min(1, "Journal entry cannot be empty")
    .max(5000, "Journal entry must be less than 5000 characters"),
  mood: z.number().min(1).max(5).optional(),
  tags: z.array(z.string().max(50)).max(10).optional(),
});

export type JournalFormData = z.infer<typeof journalSchema>;

/* ============================================================
   Profile & Settings Schemas
   ============================================================ */

export const profileSchema = z.object({
  fullName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters")
    .regex(/^[a-zA-Z\s\-']+$/, "Name can only contain letters, spaces, hyphens, and apostrophes"),
  timezone: z.string().min(1, "Timezone is required"),
});

export type ProfileFormData = z.infer<typeof profileSchema>;

export const settingsSchema = z.object({
  theme: z.enum(["light", "dark", "system"]),
  notificationsEnabled: z.boolean(),
  dailyReminderTime: z.string().nullable(),
  weeklyReportEnabled: z.boolean(),
});

export type SettingsFormData = z.infer<typeof settingsSchema>;

/* ============================================================
   Filter / Search Schemas
   ============================================================ */

export const filterSchema = z.object({
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  categories: z.array(z.string()).optional(),
  minIntensity: z.number().min(1).max(10).optional(),
  maxIntensity: z.number().min(1).max(10).optional(),
  search: z.string().max(200).optional(),
});

export type FilterFormData = z.infer<typeof filterSchema>;

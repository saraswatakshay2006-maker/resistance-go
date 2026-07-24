/* ============================================================
   Core Domain Types for Resistance OS
   ============================================================ */

/** Database row types — mirrors Supabase schema exactly */

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  timezone: string;
  created_at: string;
  updated_at: string;
}

export interface ResistanceCategory {
  id: string;
  slug: string;
  label: string;
  description: string;
  emoji: string;
  color: string;
  sort_order: number;
}

export interface ResistanceCheckin {
  id: string;
  user_id: string;
  intensity: number;
  note: string | null;
  context: string | null;
  created_at: string;
  updated_at: string;
}

export interface CheckinCategory {
  id: string;
  checkin_id: string;
  category_id: string;
}

export interface Task {
  id: string;
  user_id: string;
  checkin_id: string | null;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  created_at: string;
  updated_at: string;
  completed_at: string | null;
}

export interface JournalEntry {
  id: string;
  user_id: string;
  content: string;
  mood: MoodLevel | null;
  tags: string[];
  created_at: string;
  updated_at: string;
}

export interface Streak {
  id: string;
  user_id: string;
  current_streak: number;
  longest_streak: number;
  last_checkin_date: string | null;
  total_checkins: number;
  updated_at: string;
}

export interface UserSettings {
  id: string;
  user_id: string;
  theme: ThemePreference;
  notifications_enabled: boolean;
  daily_reminder_time: string | null;
  weekly_report_enabled: boolean;
  created_at: string;
  updated_at: string;
}

/* ============================================================
   Enums & Unions
   ============================================================ */

export type TaskStatus = "pending" | "in_progress" | "completed" | "abandoned";
export type TaskPriority = "low" | "medium" | "high" | "critical";
export type MoodLevel = 1 | 2 | 3 | 4 | 5;
export type ThemePreference = "light" | "dark" | "system";

/* ============================================================
   Composite / View Types (joined data)
   ============================================================ */

export interface CheckinWithCategories extends ResistanceCheckin {
  categories: ResistanceCategory[];
}

export interface CheckinWithDetails extends CheckinWithCategories {
  tasks: Task[];
}

export interface DashboardStats {
  todayScore: number | null;
  currentStreak: number;
  longestStreak: number;
  totalCheckins: number;
  topCategories: CategoryCount[];
  weeklyScores: DailyScore[];
  recentCheckins: CheckinWithCategories[];
}

export interface CategoryCount {
  category: ResistanceCategory;
  count: number;
  percentage: number;
}

export interface DailyScore {
  date: string;
  score: number;
  checkinCount: number;
}

export interface WeeklyReport {
  weekStart: string;
  weekEnd: string;
  averageScore: number;
  totalCheckins: number;
  topCategories: CategoryCount[];
  scoreChange: number;
  streakMaintained: boolean;
}

export interface MonthlyReport {
  month: string;
  year: number;
  averageScore: number;
  totalCheckins: number;
  topCategories: CategoryCount[];
  bestDay: DailyScore | null;
  worstDay: DailyScore | null;
  totalTasks: number;
  completedTasks: number;
}

export interface HeatmapData {
  date: string;
  value: number;
  count: number;
}

/* ============================================================
   API / Action Types
   ============================================================ */

export interface ActionResult<T = void> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

export interface FilterOptions {
  startDate?: string;
  endDate?: string;
  categories?: string[];
  minIntensity?: number;
  maxIntensity?: number;
  search?: string;
}

export interface SortOptions {
  field: string;
  direction: "asc" | "desc";
}

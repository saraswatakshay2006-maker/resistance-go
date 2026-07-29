import {
  LayoutDashboard,
  Activity,
  Zap,
  Clock,
  BarChart3,
  BookOpen,
  History,
  CalendarDays,
  User,
  Settings,
  type LucideIcon,
} from "lucide-react";

export const APP_NAME = "Resistance Go" as const;
export const APP_TAGLINE = "Don't manage tasks. Understand resistance." as const;
export const APP_DESCRIPTION =
  "Traditional productivity apps ask what you need to do. Resistance Go asks what is stopping you from making progress." as const;

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  description?: string;
}

export const DASHBOARD_NAV: NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    description: "Overview of your resistance patterns",
  },
  {
    label: "Check-in",
    href: "/check-in",
    icon: Activity,
    description: "Daily resistance check-in",
  },
  {
    label: "Break Resistance",
    href: "/break-resistance",
    icon: Zap,
    description: "Decompose resistance into action",
  },
  {
    label: "Timeline",
    href: "/timeline",
    icon: Clock,
    description: "Your resistance journey",
  },
  {
    label: "Analytics",
    href: "/analytics",
    icon: BarChart3,
    description: "Charts, trends, and insights",
  },
  {
    label: "Reflection",
    href: "/reflection",
    icon: BookOpen,
    description: "Daily journal and reflection",
  },
  {
    label: "History",
    href: "/history",
    icon: History,
    description: "Past check-ins and entries",
  },
  {
    label: "Calendar",
    href: "/calendar",
    icon: CalendarDays,
    description: "Calendar view of your data",
  },
] as const;

export const USER_NAV: NavItem[] = [
  {
    label: "Profile",
    href: "/profile",
    icon: User,
    description: "Your profile and stats",
  },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
    description: "App preferences",
  },
] as const;

export interface ResistanceCategoryConfig {
  id: string;
  label: string;
  description: string;
  emoji: string;
  color: string;
}

export const RESISTANCE_CATEGORIES: ResistanceCategoryConfig[] = [
  {
    id: "fear",
    label: "Fear",
    description: "Anxiety about failure, judgment, or the unknown",
    emoji: "😨",
    color: "#ef4444",
  },
  {
    id: "overwhelm",
    label: "Overwhelm",
    description: "Too many things, unclear priorities, cognitive overload",
    emoji: "🌊",
    color: "#3b82f6",
  },
  {
    id: "perfectionism",
    label: "Perfectionism",
    description: "Won't start until conditions are perfect",
    emoji: "✨",
    color: "#a855f7",
  },
  {
    id: "avoidance",
    label: "Avoidance",
    description: "Deliberately steering away from discomfort",
    emoji: "🙈",
    color: "#f59e0b",
  },
  {
    id: "fatigue",
    label: "Fatigue",
    description: "Physical or mental exhaustion draining capacity",
    emoji: "😴",
    color: "#6366f1",
  },
  {
    id: "distraction",
    label: "Distraction",
    description: "Pulled away by notifications, social media, other tasks",
    emoji: "📱",
    color: "#ec4899",
  },
  {
    id: "ambiguity",
    label: "Ambiguity",
    description: "Unclear what the next step is or how to proceed",
    emoji: "🌫️",
    color: "#64748b",
  },
  {
    id: "self-doubt",
    label: "Self-Doubt",
    description: "Questioning your abilities or worthiness",
    emoji: "🪞",
    color: "#14b8a6",
  },
  {
    id: "boredom",
    label: "Boredom",
    description: "Task feels monotonous or meaningless",
    emoji: "😑",
    color: "#78716c",
  },
  {
    id: "procrastination",
    label: "Procrastination",
    description: "Delaying despite knowing consequences",
    emoji: "⏳",
    color: "#f97316",
  },
] as const;

export const INTENSITY_LABELS: Record<number, string> = {
  1: "Barely noticeable",
  2: "Mild",
  3: "Noticeable",
  4: "Moderate",
  5: "Significant",
  6: "Strong",
  7: "Very strong",
  8: "Intense",
  9: "Overwhelming",
  10: "Paralyzing",
} as const;

export const STREAK_MILESTONES = [3, 7, 14, 21, 30, 60, 90, 180, 365] as const;

export const PAGE_SIZE = 10 as const;
export const MAX_JOURNAL_LENGTH = 5000 as const;
export const MAX_NOTE_LENGTH = 1000 as const;

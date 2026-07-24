"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { FileQuestion, WifiOff, Search, Inbox, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  iconNode?: ReactNode;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export function EmptyState({
  iconNode,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "flex flex-col items-center justify-center py-16 text-center",
        className
      )}
      role="status"
    >
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-2">
        {iconNode ?? <Inbox className="h-8 w-8 text-muted" />}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-foreground">{title}</h3>
      <p className="mb-6 max-w-sm text-sm text-muted">{description}</p>
      {action && (
        <button
          onClick={action.onClick}
          className={cn(
            "rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground",
            "transition-colors hover:bg-primary-hover focus-ring"
          )}
        >
          {action.label}
        </button>
      )}
    </motion.div>
  );
}

export function NoResultsState() {
  return (
    <EmptyState
      iconNode={<Search className="h-8 w-8 text-muted" />}
      title="No results found"
      description="Try adjusting your search or filter criteria to find what you're looking for."
    />
  );
}

export function NoDataState() {
  return (
    <EmptyState
      iconNode={<BarChart3 className="h-8 w-8 text-muted" />}
      title="No data yet"
      description="Start logging your resistance check-ins to see patterns and insights here."
    />
  );
}

export function OfflineState() {
  return (
    <EmptyState
      iconNode={<WifiOff className="h-8 w-8 text-muted" />}
      title="You're offline"
      description="It looks like you've lost your internet connection. Some features may be unavailable."
    />
  );
}

export function NotFoundState() {
  return (
    <EmptyState
      iconNode={<FileQuestion className="h-8 w-8 text-muted" />}
      title="Page not found"
      description="The page you're looking for doesn't exist or has been moved."
    />
  );
}

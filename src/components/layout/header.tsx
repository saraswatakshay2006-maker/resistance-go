"use client";

import { useState, useEffect } from "react";
import { Menu, Search, Bell, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface HeaderProps {
  title?: string;
  subtitle?: string;
  sidebarCollapsed: boolean;
  onMenuClick: () => void;
}

export function Header({
  title,
  subtitle,
  sidebarCollapsed,
  onMenuClick,
}: HeaderProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <motion.header
      initial={false}
      animate={{
        paddingLeft: sidebarCollapsed ? 72 : 260,
      }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed top-0 right-0 left-0 z-30 flex h-16 items-center gap-4 border-b border-border",
        "bg-background/80 px-4 backdrop-blur-xl md:px-6",
        "max-lg:!pl-4"
      )}
      role="banner"
    >
      {/* Mobile menu button */}
      <button
        onClick={onMenuClick}
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-lg lg:hidden",
          "text-muted hover:bg-surface-2 hover:text-foreground",
          "transition-colors focus-ring"
        )}
        aria-label="Toggle navigation menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Page title */}
      <div className="flex-1">
        {title && (
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-foreground">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs text-muted">{subtitle}</p>
            )}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1">
        {/* Search */}
        <button
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-lg",
            "text-muted hover:bg-surface-2 hover:text-foreground",
            "transition-colors focus-ring"
          )}
          aria-label="Search"
        >
          <Search className="h-4 w-4" />
        </button>

        {/* Notifications */}
        <button
          className={cn(
            "relative flex h-9 w-9 items-center justify-center rounded-lg",
            "text-muted hover:bg-surface-2 hover:text-foreground",
            "transition-colors focus-ring"
          )}
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary" />
        </button>

        {/* Theme toggle */}
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-lg",
            "text-muted hover:bg-surface-2 hover:text-foreground",
            "transition-colors focus-ring"
          )}
          aria-label={mounted ? `Switch to ${theme === "dark" ? "light" : "dark"} mode` : "Toggle theme"}
        >
          {mounted ? (
            <motion.div
              key={theme}
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </motion.div>
          ) : (
            <div className="h-4 w-4" />
          )}
        </button>
      </div>
    </motion.header>
  );
}

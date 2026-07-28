"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DASHBOARD_NAV, USER_NAV, APP_NAME } from "@/lib/constants";
import { useIsMobile } from "@/hooks/use-media-query";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  onSignOut: () => void;
}

export function Sidebar({ collapsed, onToggle, onSignOut }: SidebarProps) {
  const pathname = usePathname();
  const isMobile = useIsMobile();

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isMobile && !collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={onToggle}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{
          width: collapsed && !isMobile ? 72 : 260,
          x: isMobile && collapsed ? -260 : 0,
        }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed left-0 top-0 z-50 flex h-screen flex-col border-r border-border",
          "bg-surface-0/80 backdrop-blur-xl",
          isMobile && "shadow-xl"
        )}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Header */}
        <div className="flex h-16 items-center justify-between px-4">
          <AnimatePresence mode="wait">
            {!collapsed || isMobile ? (
              <motion.div
                key="full-logo"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="flex items-center gap-2.5"
              >
                <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-primary to-secondary">
                  <Image src="/logo.png" alt="Logo" width={32} height={32} className="h-full w-full object-cover" />
                </div>
                <span className="text-sm font-semibold tracking-tight text-foreground">
                  {APP_NAME}
                </span>
              </motion.div>
            ) : (
              <motion.div
                key="icon-logo"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-primary to-secondary"
              >
                <Image src="/logo.png" alt="Logo" width={32} height={32} className="h-full w-full object-cover" />
              </motion.div>
            )}
          </AnimatePresence>

          {!isMobile && (
            <button
              onClick={onToggle}
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-md",
                "text-muted hover:text-foreground hover:bg-surface-2",
                "transition-colors focus-ring"
              )}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              <ChevronLeft
                className={cn(
                  "h-4 w-4 transition-transform duration-300",
                  collapsed && "rotate-180"
                )}
              />
            </button>
          )}
        </div>

        {/* Main nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-2" aria-label="Primary">
          <ul className="space-y-1">
            {DASHBOARD_NAV.map((item) => {
              const isActive =
                pathname === item.href ||
                pathname.startsWith(`${item.href}/`);
              const Icon = item.icon;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "group relative flex items-center gap-3 rounded-lg px-3 py-2.5",
                      "text-sm font-medium transition-all duration-200",
                      "focus-ring",
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted hover:bg-surface-2 hover:text-foreground"
                    )}
                    title={collapsed && !isMobile ? item.label : undefined}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => isMobile && onToggle()}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="sidebar-active"
                        className="absolute inset-0 rounded-lg bg-primary/10"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                      />
                    )}
                    <Icon
                      className={cn(
                        "relative z-10 h-5 w-5 shrink-0",
                        isActive ? "text-primary" : "text-muted group-hover:text-foreground"
                      )}
                    />
                    <AnimatePresence>
                      {(!collapsed || isMobile) && (
                        <motion.span
                          initial={{ opacity: 0, width: 0 }}
                          animate={{ opacity: 1, width: "auto" }}
                          exit={{ opacity: 0, width: 0 }}
                          className="relative z-10 truncate"
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom section */}
        <div className="border-t border-border px-3 py-3">
          <ul className="space-y-1">
            {USER_NAV.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2",
                      "text-sm font-medium transition-colors",
                      "focus-ring",
                      isActive
                        ? "text-primary bg-primary/10"
                        : "text-muted hover:bg-surface-2 hover:text-foreground"
                    )}
                    title={collapsed && !isMobile ? item.label : undefined}
                    onClick={() => isMobile && onToggle()}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <AnimatePresence>
                      {(!collapsed || isMobile) && (
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="truncate"
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </Link>
                </li>
              );
            })}
            <li>
              <button
                onClick={onSignOut}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2",
                  "text-sm font-medium text-muted transition-colors",
                  "hover:bg-destructive/10 hover:text-destructive focus-ring"
                )}
                title={collapsed && !isMobile ? "Sign out" : undefined}
              >
                <LogOut className="h-4 w-4 shrink-0" />
                <AnimatePresence>
                  {(!collapsed || isMobile) && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="truncate"
                    >
                      Sign out
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </li>
          </ul>
        </div>
      </motion.aside>
    </>
  );
}

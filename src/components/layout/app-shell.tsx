"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Sidebar } from "./sidebar";
import { Header } from "./header";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useIsMobile } from "@/hooks/use-media-query";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

interface AppShellProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

export function AppShell({ children, title, subtitle }: AppShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useLocalStorage(
    "sidebar-collapsed",
    false
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const isMobile = useIsMobile();
  const router = useRouter();

  const isCollapsed = isMobile ? !mobileOpen : sidebarCollapsed;

  function handleToggle() {
    if (isMobile) {
      setMobileOpen((prev) => !prev);
    } else {
      setSidebarCollapsed((prev) => !prev);
    }
  }

  async function handleSignOut() {
    const supabase = getSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="relative min-h-screen">
      <Sidebar
        collapsed={isCollapsed}
        onToggle={handleToggle}
        onSignOut={handleSignOut}
      />

      <Header
        title={title}
        subtitle={subtitle}
        sidebarCollapsed={sidebarCollapsed}
        onMenuClick={handleToggle}
      />

      <motion.main
        initial={false}
        animate={{
          paddingLeft: sidebarCollapsed && !isMobile ? 72 : isMobile ? 0 : 260,
        }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="min-h-screen pt-16"
      >
        <div className="mx-auto max-w-7xl p-4 md:p-6 lg:p-8">
          {children}
        </div>
      </motion.main>
    </div>
  );
}

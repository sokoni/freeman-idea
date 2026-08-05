"use client";

import { useTheme } from "next-themes";
import { Search, Sun, Moon, Command, GraduationCap, Menu } from "lucide-react";
import { UserDropdown } from "./UserDropdown";
import { NotificationsDropdown } from "./NotificationsDropdown";
import { UserSession } from "@/lib/auth";

interface HeaderProps {
  user: UserSession | null;
  onOpenAuth: () => void;
  onToggleSidebar?: () => void;
  onSelectRole?: (role: string) => void;
}

export function Header({ user, onOpenAuth, onToggleSidebar, onSelectRole }: HeaderProps) {
  const { theme, setTheme } = useTheme();

  return (
    <header className="h-16 border-b border-white/10 bg-midnight-dark/80 backdrop-blur-xl px-4 sm:px-6 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-3 flex-1 max-w-xl">
        {/* Mobile Sidebar Toggle Button */}
        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/10 lg:hidden"
            aria-label="Toggle Sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        {/* Brand Logo for standalone header */}
        <div className="flex items-center gap-2 mr-4 lg:hidden">
          <div className="w-8 h-8 rounded-lg bg-emerald flex items-center justify-center text-gold">
            <GraduationCap className="w-5 h-5" />
          </div>
          <span className="font-heading font-extrabold text-sm text-white">Pathway AI</span>
        </div>

        {/* Global Command + K Search Bar (Linear / Notion Style) */}
        <div className="relative flex-1 max-w-md hidden sm:block">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search scholarships, grants, budget tools... (⌘K)"
            className="w-full pl-10 pr-12 py-2 rounded-full bg-white/5 border border-white/10 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-emerald-light transition-all"
          />
          <div className="absolute right-3 top-2.5 flex items-center gap-0.5 text-[10px] text-gray-400 font-mono bg-white/10 px-1.5 py-0.5 rounded">
            <Command className="w-3 h-3" /> K
          </div>
        </div>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-3">
        {/* Theme Switcher */}
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-all"
          aria-label="Toggle Theme"
        >
          {theme === "dark" ? <Sun className="w-4 h-4 text-gold" /> : <Moon className="w-4 h-4 text-emerald-light" />}
        </button>

        {/* Live Notifications Dropdown */}
        <NotificationsDropdown />

        {/* User Account Profile Dropdown */}
        <UserDropdown user={user} onOpenAuth={onOpenAuth} onSelectRole={onSelectRole} />
      </div>
    </header>
  );
}

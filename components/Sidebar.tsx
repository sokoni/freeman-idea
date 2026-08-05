"use client";

import {
  GraduationCap,
  LayoutDashboard,
  Bot,
  Award,
  Wallet,
  Building2,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Shield,
  Layers,
  Sparkles,
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  userRole?: string;
}

export function Sidebar({ activeTab, onSelectTab, collapsed, onToggleCollapse, userRole = "student" }: SidebarProps) {
  const navItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard, shortcut: "⌘1", roles: ["student", "staff", "institution_admin", "platform_admin"] },
    { id: "ai_coach", label: "AI Coach", icon: Bot, shortcut: "⌘2", roles: ["student", "staff", "institution_admin", "platform_admin"] },
    { id: "opportunities", label: "Opportunities", icon: Award, shortcut: "⌘3", roles: ["student"] },
    { id: "budget", label: "Budget Planner", icon: Wallet, shortcut: "⌘4", roles: ["student"] },
    { id: "resources", label: "Resource Center", icon: Building2, shortcut: "⌘5", roles: ["student", "staff"] },
    { id: "analytics", label: "University Analytics", icon: BarChart3, shortcut: "⌘6", roles: ["staff", "institution_admin", "platform_admin"] },
    { id: "settings", label: "Settings", icon: Settings, shortcut: "⌘S", roles: ["student", "staff", "institution_admin", "platform_admin"] },
  ];

  const visibleItems = navItems.filter((item) => item.roles.includes(userRole) || userRole === "platform_admin");

  return (
    <aside
      className={`h-screen sticky top-0 z-30 bg-midnight-dark border-r border-white/10 flex flex-col justify-between transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Top Sidebar Header */}
      <div>
        <div className="h-16 px-4 flex items-center justify-between border-b border-white/10">
          {!collapsed && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald to-midnight p-1.5 flex items-center justify-center text-gold shadow-md">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="font-heading font-extrabold text-base text-white tracking-tight">
                Pathway <span className="text-emerald-light">AI</span>
              </span>
            </div>
          )}

          {collapsed && (
            <div className="w-8 h-8 rounded-lg bg-emerald mx-auto flex items-center justify-center text-gold shadow-md">
              <GraduationCap className="w-5 h-5" />
            </div>
          )}

          <button
            onClick={onToggleCollapse}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors hidden lg:block"
            aria-label="Collapse Sidebar"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="p-3 space-y-1">
          {!collapsed && (
            <div className="px-3 py-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              {userRole.replace("_", " ")} Portal
            </div>
          )}

          {visibleItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-heading font-semibold transition-all group ${
                  isActive
                    ? "bg-gradient-to-r from-emerald/20 to-emerald/10 text-emerald-light border border-emerald/30 shadow-md"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <div className="flex items-center gap-3">
                  <IconComponent className={`w-4 h-4 ${isActive ? "text-emerald-light" : "text-gray-400 group-hover:text-white"}`} />
                  {!collapsed && <span>{item.label}</span>}
                </div>

                {!collapsed && (
                  <span className="text-[10px] font-mono text-gray-500 opacity-60 group-hover:opacity-100">
                    {item.shortcut}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Footer Info */}
      <div className="p-4 border-t border-white/10">
        {!collapsed && (
          <div className="glass-card p-3 rounded-2xl border border-white/10 space-y-2 text-center">
            <div className="flex items-center justify-center gap-2 text-xs font-bold text-emerald-light">
              <Shield className="w-3.5 h-3.5" />
              <span>FERPA Compliant</span>
            </div>
            <p className="text-[10px] text-gray-400">Institutional privacy safeguards active.</p>
          </div>
        )}
      </div>
    </aside>
  );
}

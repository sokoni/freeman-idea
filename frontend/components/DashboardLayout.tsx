"use client";

import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { UserSession } from "@/lib/auth";
import { StudentPortal } from "./StudentPortal";
import { UniversityAnalytics } from "./UniversityAnalytics";
import { AICoachChat } from "./AICoachChat";
import { Award, Wallet, Building2, LayoutDashboard, Sliders } from "lucide-react";

interface DashboardLayoutProps {
  user: UserSession | null;
  onOpenAuth: () => void;
  onSelectRole: (role: string) => void;
}

export function DashboardLayout({ user, onOpenAuth, onSelectRole }: DashboardLayoutProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const role = user?.role || "student";

  return (
    <div className="min-h-screen bg-midnight-dark text-white flex">
      {/* Sidebar Navigation */}
      <div className={`${mobileSidebarOpen ? "block" : "hidden"} lg:block`}>
        <Sidebar
          activeTab={activeTab}
          onSelectTab={(tab) => {
            setActiveTab(tab);
            setMobileSidebarOpen(false);
          }}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          userRole={role}
        />
      </div>

      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Stripe/Linear Header */}
        <Header
          user={user}
          onOpenAuth={onOpenAuth}
          onToggleSidebar={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          onSelectRole={onSelectRole}
        />

        {/* Viewport Content Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-8">
          {/* Breadcrumb & Title Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-white/10">
            <div>
              <div className="text-xs text-gray-400 font-mono uppercase tracking-wider">
                {role.replace("_", " ")} / {activeTab}
              </div>
              <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white mt-1 capitalize">
                {activeTab.replace("_", " ")} View
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-light shadow-[0_0_10px_#3DA86B]" />
              <span className="text-xs text-gray-300 font-semibold">Live Production Sync</span>
            </div>
          </div>

          {/* Dynamic Content Views */}
          {activeTab === "overview" && (
            role === "student" ? <StudentPortal /> : <UniversityAnalytics />
          )}

          {activeTab === "ai_coach" && (
            <div className="max-w-4xl mx-auto">
              <AICoachChat />
            </div>
          )}

          {activeTab === "opportunities" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-card p-6 rounded-3xl border border-white/15 space-y-3">
                <div className="p-2.5 rounded-xl bg-emerald/20 text-emerald-light w-fit"><Award className="w-5 h-5" /></div>
                <h3 className="font-heading font-bold text-white text-xl">STEM Excellence Grant</h3>
                <p className="text-sm text-gray-300">$2,500 Merit Award for CS/Data Majors. Deadline: Aug 30.</p>
                <button className="px-5 py-2.5 bg-emerald text-white rounded-full text-xs font-bold hover:bg-emerald-light transition-all">Apply Now</button>
              </div>
              <div className="glass-card p-6 rounded-3xl border border-white/15 space-y-3">
                <div className="p-2.5 rounded-xl bg-gold/20 text-gold-light w-fit"><Award className="w-5 h-5" /></div>
                <h3 className="font-heading font-bold text-white text-xl">Campus IT Assistant</h3>
                <p className="text-sm text-gray-300">$17.50/hr · 10 hrs/week flexible student hours.</p>
                <button className="px-5 py-2.5 border border-white/20 text-white rounded-full text-xs font-bold hover:bg-white/10 transition-all">Apply via Portal</button>
              </div>
            </div>
          )}

          {activeTab === "budget" && (
            <div className="glass-card p-8 rounded-3xl border border-white/15 space-y-6">
              <h3 className="font-heading font-bold text-white text-xl">Monthly Budget & Cash Flow</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                  <span className="text-xs text-gray-400">Income</span>
                  <div className="font-heading font-extrabold text-emerald-light text-2xl">+$2,450.00</div>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                  <span className="text-xs text-gray-400">Expenses</span>
                  <div className="font-heading font-extrabold text-gold-light text-2xl">-$1,820.00</div>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                  <span className="text-xs text-gray-400">Net Surplus</span>
                  <div className="font-heading font-extrabold text-white text-2xl">+$630.00</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "analytics" && <UniversityAnalytics />}

          {activeTab === "settings" && (
            <div className="glass-card p-8 rounded-3xl border border-white/15 space-y-6">
              <h3 className="font-heading font-bold text-white text-xl flex items-center gap-2">
                <Sliders className="w-5 h-5 text-emerald-light" /> Account & Security Preferences
              </h3>
              <div className="space-y-4 text-sm text-gray-300">
                <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5">
                  <div><div className="font-bold text-white">Two-Factor Authentication</div><div className="text-xs text-gray-400">Secure session with OAuth2 SSO</div></div>
                  <span className="px-3 py-1 bg-emerald/20 text-emerald-light border border-emerald/30 text-xs font-bold rounded-full">Enabled</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5">
                  <div><div className="font-bold text-white">Email Digest Notifications</div><div className="text-xs text-gray-400">Weekly scholarship matches summary</div></div>
                  <span className="px-3 py-1 bg-emerald/20 text-emerald-light border border-emerald/30 text-xs font-bold rounded-full">Active</span>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

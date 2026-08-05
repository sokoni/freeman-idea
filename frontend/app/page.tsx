"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { StatsCards } from "@/components/StatsCards";
import { StudentPortal } from "@/components/StudentPortal";
import { UniversityAnalytics } from "@/components/UniversityAnalytics";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Footer } from "@/components/Footer";
import { AuthModal } from "@/components/AuthModal";
import { getCurrentUser, clearAuthSession, UserSession, UserRole } from "@/lib/auth";
import { LayoutDashboard, Sparkles, LogOut, Shield } from "lucide-react";

export default function Home() {
  const [viewMode, setViewMode] = useState<"landing" | "dashboard">("landing");
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [userSession, setUserSession] = useState<UserSession | null>(null);

  useEffect(() => {
    const activeUser = getCurrentUser();
    setUserSession(activeUser);
  }, []);

  const handleSelectRole = (newRole: string) => {
    if (userSession) {
      const updatedUser: UserSession = { ...userSession, role: newRole as UserRole };
      setUserSession(updatedUser);
    }
  };

  // If in Dashboard View, render the Linear/Stripe style Dashboard Layout
  if (viewMode === "dashboard") {
    return (
      <DashboardLayout
        user={userSession}
        onOpenAuth={() => setAuthModalOpen(true)}
        onSelectRole={handleSelectRole}
      />
    );
  }

  return (
    <main className="min-h-screen bg-midnight-dark text-white relative">
      {/* Top Navbar */}
      <Navbar
        onOpenDemoModal={() => setDemoModalOpen(true)}
        onOpenLoginModal={() => setAuthModalOpen(true)}
      />

      {/* View Switcher Banner if User Logged In */}
      {userSession && (
        <div className="pt-24 pb-2 bg-emerald/20 border-b border-emerald/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs font-semibold text-emerald-light">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span>Authenticated: <strong>{userSession.full_name}</strong> ({userSession.role})</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setViewMode("dashboard")}
                className="flex items-center gap-1.5 px-3 py-1 bg-emerald text-white rounded-full font-bold hover:bg-emerald-light transition-all shadow-md"
              >
                <LayoutDashboard className="w-3.5 h-3.5" /> Switch to Dashboard View
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <Hero onOpenDemoModal={() => setDemoModalOpen(true)} />

      {/* Statistics Cards */}
      <StatsCards />

      {/* Student Success Portal */}
      <StudentPortal />

      {/* University Analytics Dashboard */}
      <UniversityAnalytics />

      {/* Footer */}
      <Footer />

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={(user) => {
          setUserSession(user);
          setViewMode("dashboard");
        }}
      />
    </main>
  );
}

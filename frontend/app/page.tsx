"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { StatsCards } from "@/components/StatsCards";
import { FeaturesSection } from "@/components/FeaturesSection";
import { StudentPortal } from "@/components/StudentPortal";
import { UniversityAnalytics } from "@/components/UniversityAnalytics";
import { Testimonials } from "@/components/Testimonials";
import { FAQSection } from "@/components/FAQSection";
import { CTABanner } from "@/components/CTABanner";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Footer } from "@/components/Footer";
import { AuthModal } from "@/components/AuthModal";
import { getCurrentUser, UserSession, UserRole } from "@/lib/auth";
import { LayoutDashboard, Shield, Check, X, GraduationCap } from "lucide-react";

export default function Home() {
  const [viewMode, setViewMode] = useState<"landing" | "dashboard">("landing");
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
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

  // If in Dashboard View, render the Stripe/Linear Dashboard Layout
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
              <span>Authenticated Session: <strong>{userSession.full_name}</strong> ({userSession.role})</span>
            </div>
            <button
              onClick={() => setViewMode("dashboard")}
              className="flex items-center gap-1.5 px-3 py-1 bg-emerald text-white rounded-full font-bold hover:bg-emerald-light transition-all shadow-md"
            >
              <LayoutDashboard className="w-3.5 h-3.5" /> Switch to Dashboard View
            </button>
          </div>
        </div>
      )}

      {/* 1. Hero Section */}
      <Hero onOpenDemoModal={() => setDemoModalOpen(true)} />

      {/* 2. Statistics Cards */}
      <StatsCards />

      {/* 3. Features Section */}
      <FeaturesSection />

      {/* 4. Student Success Portal */}
      <StudentPortal />

      {/* 5. University Analytics Dashboard */}
      <UniversityAnalytics />

      {/* 6. Strategic Integration Banner */}
      <section className="py-16 relative bg-midnight/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-3xl p-8 sm:p-12 text-center border border-emerald/30 bg-gradient-to-r from-emerald/10 via-midnight/50 to-gold/10">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-light">Seamless Enhancement</span>
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white mt-2 mb-4">
              Designed to Enhance, Not Replace Your Software
            </h3>
            <p className="text-gray-300 max-w-3xl mx-auto text-base mb-6">
              Pathway AI integrates cleanly with your campus systems to transform existing data into actionable recommendations for students and strategic retention insights for leadership.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {["Student Information System (SIS)", "Financial Aid", "Student Accounts / Bursar", "Career Services", "Learning Management System (LMS)", "Campus Employment", "Scholarship Databases"].map((chip) => (
                <span key={chip} className="px-4 py-2 rounded-full text-xs font-medium bg-white/10 border border-white/15 text-gray-200">
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. How It Works Section */}
      <section id="how-it-works" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-light">Step-By-Step Journey</span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white mt-2">
              How Pathway AI Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { step: "01", title: "Create Profile", desc: "Sign up via university SSO." },
              { step: "02", title: "Onboarding", desc: "Connect term aid & financial goals." },
              { step: "03", title: "Get Score", desc: "Receive baseline Financial Success Score." },
              { step: "04", title: "Ask AI Coach", desc: "Ask 24/7 financial questions." },
              { step: "05", title: "Get Matches", desc: "Receive matched aid & emergency grants." },
              { step: "06", title: "Track Progress", desc: "Stay on track through graduation." },
            ].map((s, idx) => (
              <div key={idx} className="glass-card p-5 rounded-2xl border border-white/10 text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-emerald text-white font-heading font-bold text-sm flex items-center justify-center mx-auto shadow-md">
                  {s.step}
                </div>
                <h4 className="font-heading font-bold text-white text-sm">{s.title}</h4>
                <p className="text-xs text-gray-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Testimonials Section */}
      <Testimonials />

      {/* 9. Pricing Section */}
      <section id="pricing" className="py-20 bg-midnight-dark/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-light">Deployment Options</span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white mt-2">
              Simple, Transparent Plans
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Student Plan */}
            <div className="glass-card p-8 rounded-3xl border border-white/15 flex flex-col justify-between">
              <div>
                <h3 className="font-heading font-bold text-white text-2xl mb-2">Student Plan</h3>
                <div className="font-heading font-extrabold text-4xl text-white mb-2">$0 <span className="text-sm font-normal text-gray-400">/ forever</span></div>
                <p className="text-xs text-gray-300 mb-6">Always free for enrolled college students.</p>
                <ul className="space-y-3 text-sm text-gray-300 mb-8">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-light" /> Financial Success Score</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-light" /> 24/7 AI Financial Coach</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-light" /> Smart Budget Planner</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-light" /> Matched Scholarships & Jobs</li>
                </ul>
              </div>
              <a href="#students" className="w-full py-3.5 text-center font-heading font-bold text-sm text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-full transition-all">
                Get Started Free
              </a>
            </div>

            {/* University Enterprise Plan */}
            <div className="glass-card p-8 rounded-3xl border-2 border-emerald shadow-2xl relative flex flex-col justify-between bg-gradient-to-b from-emerald/10 to-midnight">
              <span className="absolute -top-3.5 right-6 px-4 py-1 rounded-full text-xs font-bold bg-emerald text-white">Recommended</span>
              <div>
                <h3 className="font-heading font-bold text-white text-2xl mb-2">University Enterprise</h3>
                <div className="font-heading font-extrabold text-4xl text-white mb-2">Custom <span className="text-sm font-normal text-gray-400">/ institution</span></div>
                <p className="text-xs text-gray-300 mb-6">Full platform for higher ed institutions.</p>
                <ul className="space-y-3 text-sm text-gray-300 mb-8">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-light" /> Everything in Student Plan</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-light" /> Aggregated Retention Analytics</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-light" /> SIS & Financial Aid Integration</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-light" /> Single Sign-On (SSO / SAML)</li>
                </ul>
              </div>
              <button
                onClick={() => setDemoModalOpen(true)}
                className="w-full py-3.5 text-center font-heading font-bold text-sm text-white bg-gradient-to-r from-emerald to-emerald-light rounded-full shadow-lg shadow-emerald/30 hover:scale-105 transition-all"
              >
                Request University Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ Section */}
      <FAQSection />

      {/* 11. Call To Action Banner */}
      <CTABanner onOpenDemoModal={() => setDemoModalOpen(true)} />

      {/* 12. Footer */}
      <Footer />

      {/* Demo Modal */}
      {demoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card rounded-3xl p-8 max-w-md w-full relative border border-white/20">
            <button onClick={() => setDemoModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-heading font-bold text-white text-xl mb-2">Request an Institutional Demo</h3>
            <p className="text-xs text-gray-300 mb-6">See how Pathway AI integrates with your SIS to boost retention.</p>
            {submitted ? (
              <div className="p-4 rounded-xl bg-emerald/20 border border-emerald/40 text-emerald-light text-sm text-center">
                Demo request received! Our team will contact you shortly.
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                <input type="text" placeholder="Full Name" required className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white text-sm focus:outline-none focus:border-emerald" />
                <input type="email" placeholder="University Email (@edu)" required className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white text-sm focus:outline-none focus:border-emerald" />
                <input type="text" placeholder="University Name" required className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white text-sm focus:outline-none focus:border-emerald" />
                <button type="submit" className="w-full py-3 bg-emerald text-white rounded-full font-bold text-sm hover:bg-emerald-light transition-all">Schedule Demo</button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Production Auth Modal */}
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

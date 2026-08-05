"use client";

import { useState } from "react";
import { AICoachChat } from "./AICoachChat";
import { LayoutDashboard, Bot, Award, Wallet, Building2, CheckCircle, ArrowUpRight } from "lucide-react";

export function StudentPortal() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "ai" | "opportunities" | "budget" | "resources">("dashboard");

  return (
    <section id="students" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-light">Interactive Experience</span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white mt-2">
            Student Financial Success Portal
          </h2>
          <p className="text-gray-400 text-base mt-3">
            Track budgets, discover opportunities, and chat with your AI Coach in one unified interface.
          </p>
        </div>

        {/* Portal Card Wrapper */}
        <div className="glass-card rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
          {/* Navigation Bar */}
          <div className="flex bg-midnight-dark/90 border-b border-white/10 overflow-x-auto">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-heading font-semibold border-b-2 transition-all whitespace-nowrap ${
                activeTab === "dashboard"
                  ? "border-emerald-light text-emerald-light bg-emerald/10"
                  : "border-transparent text-gray-400 hover:text-white"
              }`}
            >
              <LayoutDashboard className="w-4 h-4" /> Dashboard
            </button>
            <button
              onClick={() => setActiveTab("ai")}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-heading font-semibold border-b-2 transition-all whitespace-nowrap ${
                activeTab === "ai"
                  ? "border-emerald-light text-emerald-light bg-emerald/10"
                  : "border-transparent text-gray-400 hover:text-white"
              }`}
            >
              <Bot className="w-4 h-4" /> AI Coach
            </button>
            <button
              onClick={() => setActiveTab("opportunities")}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-heading font-semibold border-b-2 transition-all whitespace-nowrap ${
                activeTab === "opportunities"
                  ? "border-emerald-light text-emerald-light bg-emerald/10"
                  : "border-transparent text-gray-400 hover:text-white"
              }`}
            >
              <Award className="w-4 h-4" /> Opportunities
            </button>
            <button
              onClick={() => setActiveTab("budget")}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-heading font-semibold border-b-2 transition-all whitespace-nowrap ${
                activeTab === "budget"
                  ? "border-emerald-light text-emerald-light bg-emerald/10"
                  : "border-transparent text-gray-400 hover:text-white"
              }`}
            >
              <Wallet className="w-4 h-4" /> Budget Planner
            </button>
            <button
              onClick={() => setActiveTab("resources")}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-heading font-semibold border-b-2 transition-all whitespace-nowrap ${
                activeTab === "resources"
                  ? "border-emerald-light text-emerald-light bg-emerald/10"
                  : "border-transparent text-gray-400 hover:text-white"
              }`}
            >
              <Building2 className="w-4 h-4" /> Resource Center
            </button>
          </div>

          {/* Portal Content Area */}
          <div className="p-6 sm:p-8">
            {/* Tab 1: Dashboard */}
            {activeTab === "dashboard" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Score Dial & Bills */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="bg-midnight-dark/70 rounded-2xl p-6 border border-white/10 text-center">
                    <h3 className="font-heading font-bold text-white text-base mb-4">Financial Success Score</h3>
                    <div className="w-32 h-32 rounded-full border-8 border-emerald border-t-gold mx-auto flex items-center justify-center mb-4">
                      <div>
                        <div className="font-heading font-extrabold text-3xl text-white">84</div>
                        <div className="text-[10px] text-gray-400">OUT OF 100</div>
                      </div>
                    </div>
                    <p className="text-xs text-gray-300 italic">"You are well-positioned for Fall 2026 tuition. 1 grant pending."</p>
                  </div>

                  <div className="bg-midnight-dark/70 rounded-2xl p-5 border border-white/10">
                    <h4 className="font-heading font-bold text-white text-sm mb-3">Upcoming Bills</h4>
                    <div className="space-y-3 text-xs">
                      <div className="flex justify-between items-center pb-2 border-b border-white/5">
                        <div><div className="font-semibold text-white">Tuition Installment #2</div><div className="text-gray-400">Due Aug 15</div></div>
                        <span className="font-bold text-gold-light">$1,200.00</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <div><div className="font-semibold text-white">Bookstore Credit</div><div className="text-gray-400">Due Aug 28</div></div>
                        <span className="font-bold text-white">$180.00</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dashboard Metrics & Recommendations */}
                <div className="lg:col-span-8 space-y-6">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                      <span className="block text-xs text-gray-400 mb-1">Monthly Income</span>
                      <span className="font-heading font-bold text-emerald-light text-xl">$2,450</span>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                      <span className="block text-xs text-gray-400 mb-1">Monthly Expenses</span>
                      <span className="font-heading font-bold text-gold-light text-xl">$1,820</span>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                      <span className="block text-xs text-gray-400 mb-1">Financial Aid</span>
                      <span className="font-heading font-bold text-white text-xl">$3,500</span>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                      <span className="block text-xs text-gray-400 mb-1">Savings Goal</span>
                      <span className="font-heading font-bold text-emerald-light text-xl">76%</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-heading font-bold text-white text-base">Matched Opportunities For You</h4>
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-emerald/20 text-emerald-light"><Award className="w-5 h-5" /></div>
                        <div>
                          <div className="font-bold text-white text-sm">Women in STEM Excellence Scholarship</div>
                          <div className="text-xs text-gray-400">$2,500 Award · Deadline: Aug 30 · 98% Match</div>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-emerald text-white rounded-full text-xs font-semibold hover:bg-emerald-light transition-all">Apply</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: AI Coach */}
            {activeTab === "ai" && <AICoachChat />}

            {/* Tab 3: Opportunities */}
            {activeTab === "opportunities" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-midnight-dark/70 p-6 rounded-2xl border border-white/10 space-y-3">
                  <span className="text-xs font-bold text-emerald-light uppercase">Scholarship</span>
                  <h3 className="font-heading font-bold text-white text-lg">Dean's Leadership Award</h3>
                  <p className="text-xs text-gray-300">Awarded to juniors with strong academic performance and campus involvement.</p>
                  <div className="flex justify-between items-center pt-2">
                    <span className="font-heading font-extrabold text-gold-light text-xl">$3,000</span>
                    <button className="px-4 py-2 border border-white/20 rounded-full text-xs text-white font-semibold hover:bg-white/10">Quick Apply</button>
                  </div>
                </div>

                <div className="bg-midnight-dark/70 p-6 rounded-2xl border border-white/10 space-y-3">
                  <span className="text-xs font-bold text-gold-light uppercase">Campus Job</span>
                  <h3 className="font-heading font-bold text-white text-lg">Student Technology Assistant</h3>
                  <p className="text-xs text-gray-300">Support IT helpdesk inquiries in the library. High study-time availability.</p>
                  <div className="flex justify-between items-center pt-2">
                    <span className="font-heading font-extrabold text-white text-xl">$17.00 / hr</span>
                    <button className="px-4 py-2 border border-white/20 rounded-full text-xs text-white font-semibold hover:bg-white/10">Apply via Portal</button>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 4: Budget Planner */}
            {activeTab === "budget" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-midnight-dark/70 p-6 rounded-2xl border border-white/10 space-y-4">
                  <h3 className="font-heading font-bold text-white text-base">Cash Flow Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-gray-300"><span>Monthly Income</span><span className="font-bold text-emerald-light">+$2,450.00</span></div>
                    <div className="flex justify-between text-gray-300"><span>Monthly Expenses</span><span className="font-bold text-gold-light">-$1,820.00</span></div>
                    <div className="pt-2 border-t border-white/10 flex justify-between font-bold text-white text-base"><span>Net Balance</span><span className="text-emerald-light">+$630.00</span></div>
                  </div>
                </div>

                <div className="bg-midnight-dark/70 p-6 rounded-2xl border border-white/10 space-y-4">
                  <h3 className="font-heading font-bold text-white text-base">Expense Categories</h3>
                  <div className="space-y-3 text-xs">
                    <div>
                      <div className="flex justify-between text-gray-300 mb-1"><span>Rent & Housing</span><span>52%</span></div>
                      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden"><div className="h-full bg-emerald rounded-full w-[52%]" /></div>
                    </div>
                    <div>
                      <div className="flex justify-between text-gray-300 mb-1"><span>Food & Groceries</span><span>23%</span></div>
                      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden"><div className="h-full bg-gold rounded-full w-[23%]" /></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 5: Resource Center */}
            {activeTab === "resources" && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-midnight-dark/70 p-6 rounded-2xl border border-white/10 text-center space-y-3">
                  <div className="text-3xl">🍎</div>
                  <h4 className="font-heading font-bold text-white text-base">Campus Food Pantry</h4>
                  <p className="text-xs text-gray-400">Free confidential groceries and meal vouchers for students in need.</p>
                  <button className="px-4 py-2 bg-white/10 rounded-full text-xs font-semibold text-white hover:bg-white/20">Location & Hours</button>
                </div>
                <div className="bg-midnight-dark/70 p-6 rounded-2xl border border-white/10 text-center space-y-3">
                  <div className="text-3xl">🏡</div>
                  <h4 className="font-heading font-bold text-white text-base">Emergency Housing Support</h4>
                  <p className="text-xs text-gray-400">Short-term emergency housing grants and rent support programs.</p>
                  <button className="px-4 py-2 bg-white/10 rounded-full text-xs font-semibold text-white hover:bg-white/20">Contact Office</button>
                </div>
                <div className="bg-midnight-dark/70 p-6 rounded-2xl border border-white/10 text-center space-y-3">
                  <div className="text-3xl">🚌</div>
                  <h4 className="font-heading font-bold text-white text-base">Transportation Aid</h4>
                  <p className="text-xs text-gray-400">Subsidized monthly transit passes and emergency repair vouchers.</p>
                  <button className="px-4 py-2 bg-white/10 rounded-full text-xs font-semibold text-white hover:bg-white/20">Claim Pass</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

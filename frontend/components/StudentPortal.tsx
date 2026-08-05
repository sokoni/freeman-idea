"use client";

import { useState, useEffect } from "react";
import {
  getStudentProfile,
  getStudentGoals,
  getStudentNotifications,
  getRecentAIChats,
  getScholarships,
  getCampusResources,
  StudentProfileData,
  FinancialGoalData,
  NotificationAlertData,
  AIChatHistoryData,
  ScholarshipData,
  CampusResourceData
} from "@/lib/api";
import { AICoachChat } from "./AICoachChat";
import {
  LayoutDashboard,
  Wallet,
  Award,
  Building2,
  Bot,
  Bell,
  Target,
  Settings,
  User,
  TrendingUp,
  CheckCircle,
  AlertTriangle,
  Sparkles,
  Calendar,
  DollarSign,
  ArrowUpRight,
  Clock,
  ShieldCheck
} from "lucide-react";

export function StudentPortal() {
  const [activeTab, setActiveTab] = useState<
    "overview" | "budget" | "score" | "opportunities" | "resources" | "ai" | "notifications" | "goals" | "settings" | "profile"
  >("overview");

  const [profile, setProfile] = useState<StudentProfileData | null>(null);
  const [goals, setGoals] = useState<FinancialGoalData[]>([]);
  const [notifications, setNotifications] = useState<NotificationAlertData[]>([]);
  const [aiChats, setAiChats] = useState<AIChatHistoryData[]>([]);
  const [scholarships, setScholarships] = useState<ScholarshipData[]>([]);
  const [resources, setResources] = useState<CampusResourceData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const [profData, goalData, notifData, chatData, schData, resData] = await Promise.all([
          getStudentProfile("std_101"),
          getStudentGoals("std_101"),
          getStudentNotifications("std_101"),
          getRecentAIChats("std_101"),
          getScholarships(),
          getCampusResources()
        ]);

        setProfile(profData);
        setGoals(goalData);
        setNotifications(notifData);
        setAiChats(chatData);
        setScholarships(schData);
        setResources(resData);
      } catch (err) {
        console.error("Error loading dashboard data:", err);
      } finally {
        setLoading(false);
      }
    }

    loadDashboardData();
  }, []);

  const tabs = [
    { id: "overview", label: "Dashboard", icon: LayoutDashboard },
    { id: "budget", label: "Budget Planner", icon: Wallet },
    { id: "score", label: "Pathway Score", icon: TrendingUp },
    { id: "opportunities", label: "Opportunity Hub", icon: Award },
    { id: "resources", label: "Resource Navigator", icon: Building2 },
    { id: "ai", label: "AI Wellness Coach", icon: Bot },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "goals", label: "Goals", icon: Target },
    { id: "settings", label: "Settings", icon: Settings },
    { id: "profile", label: "Profile", icon: User },
  ];

  if (loading || !profile) {
    return (
      <div className="py-20 text-center text-gray-400">
        <Sparkles className="w-8 h-8 animate-spin text-emerald-light mx-auto mb-3" />
        <p className="text-sm font-heading font-semibold">Loading Student Financial Success Dashboard...</p>
      </div>
    );
  }

  const netBalance = profile.monthly_income - profile.monthly_expenses;

  return (
    <section id="students" className="py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-emerald-light">Student Financial Success Portal</div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white mt-1">
              Welcome back, {profile.full_name}
            </h2>
            <p className="text-xs text-gray-400">{profile.major} · {profile.academic_year} · {profile.university_name}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-emerald/20 border border-emerald/30 text-emerald-light text-xs font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" /> Financial Health: {profile.financial_success_score}/100 Healthy
            </span>
          </div>
        </div>

        {/* Dashboard Card Container */}
        <div className="glass-card rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
          
          {/* Navigation Bar for all 10 pages */}
          <div className="flex bg-midnight-dark/90 border-b border-white/10 overflow-x-auto p-1 scrollbar-none">
            {tabs.map((t) => {
              const IconComp = t.icon;
              const isActive = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id as any)}
                  className={`flex items-center gap-2 px-4 py-3 text-xs font-heading font-semibold rounded-2xl transition-all whitespace-nowrap ${
                    isActive
                      ? "bg-gradient-to-r from-emerald/20 to-emerald/10 text-emerald-light border border-emerald/30 shadow-md"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <IconComp className={`w-4 h-4 ${isActive ? "text-emerald-light" : "text-gray-400"}`} />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          {/* Page Content Viewport */}
          <div className="p-6 sm:p-8 space-y-8 font-body">

            {/* 1. DASHBOARD OVERVIEW PAGE */}
            {activeTab === "overview" && (
              <div className="space-y-8">
                {/* 4 Top Metric Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-midnight-dark/70 p-5 rounded-2xl border border-white/10 space-y-1">
                    <span className="text-xs text-gray-400 block">Monthly Income</span>
                    <span className="font-heading font-extrabold text-2xl text-emerald-light">${profile.monthly_income.toLocaleString()}</span>
                    <span className="text-[11px] text-gray-400 block">Campus Job + Aid Stipend</span>
                  </div>
                  <div className="bg-midnight-dark/70 p-5 rounded-2xl border border-white/10 space-y-1">
                    <span className="text-xs text-gray-400 block">Monthly Expenses</span>
                    <span className="font-heading font-extrabold text-2xl text-gold-light">${profile.monthly_expenses.toLocaleString()}</span>
                    <span className="text-[11px] text-gray-400 block">Housing, Food & Supplies</span>
                  </div>
                  <div className="bg-midnight-dark/70 p-5 rounded-2xl border border-white/10 space-y-1">
                    <span className="text-xs text-gray-400 block">Current Savings</span>
                    <span className="font-heading font-extrabold text-2xl text-white">${profile.current_savings.toLocaleString()}</span>
                    <span className="text-[11px] text-emerald-light block font-semibold">{Math.round((profile.current_savings / profile.savings_goal) * 100)}% of ${profile.savings_goal} Goal</span>
                  </div>
                  <div className="bg-midnight-dark/70 p-5 rounded-2xl border border-white/10 space-y-1">
                    <span className="text-xs text-gray-400 block">Financial Aid Package</span>
                    <span className="font-heading font-extrabold text-2xl text-white">${profile.financial_aid_total.toLocaleString()}</span>
                    <span className="text-[11px] text-gray-400 block">Pell Grant + Merit Aid</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left Column: Pathway Score & Upcoming Bills */}
                  <div className="lg:col-span-5 space-y-6">
                    {/* Score Box */}
                    <div className="bg-midnight-dark/80 p-6 rounded-2xl border border-white/10 text-center space-y-3">
                      <h3 className="font-heading font-bold text-white text-base">Financial Success Score</h3>
                      <div className="w-32 h-32 rounded-full border-8 border-emerald border-t-gold mx-auto flex items-center justify-center">
                        <div>
                          <div className="font-heading font-extrabold text-3xl text-white">{profile.financial_success_score}</div>
                          <div className="text-[10px] text-gray-400">OUT OF 100</div>
                        </div>
                      </div>
                      <p className="text-xs text-gray-300 italic">"On track for tuition installment #2. Net balance +${netBalance}/mo."</p>
                    </div>

                    {/* Upcoming Bills & Deadlines */}
                    <div className="bg-midnight-dark/80 p-5 rounded-2xl border border-white/10 space-y-4">
                      <h4 className="font-heading font-bold text-white text-sm flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gold-light" /> Upcoming Bills & Deadlines
                      </h4>
                      <div className="space-y-3">
                        {profile.upcoming_bills.map((bill) => (
                          <div key={bill.id} className="flex justify-between items-center pb-2.5 border-b border-white/5 last:border-0 text-xs">
                            <div>
                              <div className="font-semibold text-white">{bill.name}</div>
                              <div className="text-[11px] text-gray-400">Due {bill.due_date}</div>
                            </div>
                            <span className="font-bold text-gold-light">${bill.amount.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Scholarships, Recommended Resources & Recent AI Chats */}
                  <div className="lg:col-span-7 space-y-6">
                    {/* Scholarships Preview */}
                    <div className="space-y-3">
                      <h4 className="font-heading font-bold text-white text-sm flex items-center gap-2">
                        <Award className="w-4 h-4 text-emerald-light" /> Matched Scholarships & Grants
                      </h4>
                      {scholarships.map((sch) => (
                        <div key={sch.id} className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-center justify-between gap-4">
                          <div>
                            <div className="font-bold text-white text-sm">{sch.title}</div>
                            <div className="text-xs text-gray-400">{sch.provider} · Deadline: {sch.deadline} · {sch.match_rate}% Match</div>
                          </div>
                          <span className="font-heading font-extrabold text-gold-light text-base">${sch.award_amount.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>

                    {/* Recent AI Chats */}
                    <div className="space-y-3">
                      <h4 className="font-heading font-bold text-white text-sm flex items-center gap-2">
                        <Bot className="w-4 h-4 text-emerald-light" /> Recent AI Coach Chats
                      </h4>
                      {aiChats.map((chat) => (
                        <div key={chat.id} className="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-1.5 text-xs">
                          <div className="font-bold text-emerald-light">Q: "{chat.question}"</div>
                          <p className="text-gray-300 leading-relaxed">{chat.answer}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. BUDGET PLANNER PAGE */}
            {activeTab === "budget" && (
              <div className="space-y-6">
                <h3 className="font-heading font-bold text-white text-xl">Monthly Budget & Cash Flow Planner</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-midnight-dark/80 p-5 rounded-2xl border border-white/10 space-y-1">
                    <span className="text-xs text-gray-400">Total Monthly Income</span>
                    <div className="font-heading font-extrabold text-2xl text-emerald-light">+${profile.monthly_income.toLocaleString()}</div>
                  </div>
                  <div className="bg-midnight-dark/80 p-5 rounded-2xl border border-white/10 space-y-1">
                    <span className="text-xs text-gray-400">Total Monthly Expenses</span>
                    <div className="font-heading font-extrabold text-2xl text-gold-light">-${profile.monthly_expenses.toLocaleString()}</div>
                  </div>
                  <div className="bg-midnight-dark/80 p-5 rounded-2xl border border-white/10 space-y-1">
                    <span className="text-xs text-gray-400">Net Balance Surplus</span>
                    <div className="font-heading font-extrabold text-2xl text-white">+${netBalance.toLocaleString()}</div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. PATHWAY SCORE PAGE */}
            {activeTab === "score" && (
              <div className="max-w-2xl mx-auto space-y-6 text-center">
                <h3 className="font-heading font-bold text-white text-2xl">Pathway Financial Success Score</h3>
                <div className="w-40 h-40 rounded-full border-8 border-emerald border-t-gold mx-auto flex items-center justify-center">
                  <div>
                    <div className="font-heading font-extrabold text-4xl text-white">{profile.financial_success_score}</div>
                    <div className="text-xs text-gray-400">OUT OF 100</div>
                  </div>
                </div>
                <p className="text-sm text-gray-300">Your score is based on term aid package, savings discipline, and expense ratio.</p>
              </div>
            )}

            {/* 4. OPPORTUNITY HUB PAGE */}
            {activeTab === "opportunities" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {scholarships.map((sch) => (
                  <div key={sch.id} className="bg-midnight-dark/80 p-6 rounded-2xl border border-white/10 space-y-3">
                    <span className="text-xs font-bold text-emerald-light uppercase">Scholarship · {sch.match_rate}% Match</span>
                    <h3 className="font-heading font-bold text-white text-lg">{sch.title}</h3>
                    <p className="text-xs text-gray-300">{sch.description}</p>
                    <div className="flex justify-between items-center pt-2">
                      <span className="font-heading font-extrabold text-gold-light text-xl">${sch.award_amount.toLocaleString()}</span>
                      <button className="px-4 py-2 bg-emerald text-white text-xs font-semibold rounded-full hover:bg-emerald-light">Apply</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 5. RESOURCE NAVIGATOR PAGE */}
            {activeTab === "resources" && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {resources.map((res) => (
                  <div key={res.id} className="bg-midnight-dark/80 p-6 rounded-2xl border border-white/10 text-center space-y-3">
                    <Building2 className="w-8 h-8 text-emerald-light mx-auto" />
                    <h4 className="font-heading font-bold text-white text-base">{res.name}</h4>
                    <p className="text-xs text-gray-400">{res.description}</p>
                    <div className="text-[11px] text-gray-400">{res.location}</div>
                  </div>
                ))}
              </div>
            )}

            {/* 6. AI WELLNESS COACH PAGE */}
            {activeTab === "ai" && <AICoachChat />}

            {/* 7. NOTIFICATIONS PAGE */}
            {activeTab === "notifications" && (
              <div className="space-y-4">
                <h3 className="font-heading font-bold text-white text-xl">Live System Notifications</h3>
                {notifications.map((n) => (
                  <div key={n.id} className="bg-midnight-dark/80 p-4 rounded-2xl border border-white/10 space-y-1">
                    <div className="font-bold text-white text-sm">{n.title}</div>
                    <p className="text-xs text-gray-300">{n.message}</p>
                  </div>
                ))}
              </div>
            )}

            {/* 8. GOALS PAGE */}
            {activeTab === "goals" && (
              <div className="space-y-6">
                <h3 className="font-heading font-bold text-white text-xl">Active Savings & Milestone Goals</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {goals.map((g) => (
                    <div key={g.id} className="bg-midnight-dark/80 p-5 rounded-2xl border border-white/10 space-y-3">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-white">{g.title}</span>
                        <span className="text-emerald-light font-bold">${g.current_amount} / ${g.target_amount}</span>
                      </div>
                      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald rounded-full" style={{ width: `${(g.current_amount / g.target_amount) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 9. SETTINGS PAGE */}
            {activeTab === "settings" && (
              <div className="bg-midnight-dark/80 p-6 rounded-2xl border border-white/10 space-y-4">
                <h3 className="font-heading font-bold text-white text-xl">Account Preferences</h3>
                <p className="text-xs text-gray-400">Manage security, OAuth2 SSO, and email digest settings.</p>
              </div>
            )}

            {/* 10. PROFILE PAGE */}
            {activeTab === "profile" && (
              <div className="bg-midnight-dark/80 p-6 rounded-2xl border border-white/10 space-y-4">
                <h3 className="font-heading font-bold text-white text-xl">Student Profile & Academic Info</h3>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div><span className="text-gray-400">Full Name</span><div className="font-bold text-white text-sm">{profile.full_name}</div></div>
                  <div><span className="text-gray-400">Email</span><div className="font-bold text-white text-sm">{profile.email}</div></div>
                  <div><span className="text-gray-400">Major</span><div className="font-bold text-white text-sm">{profile.major}</div></div>
                  <div><span className="text-gray-400">Academic Year</span><div className="font-bold text-white text-sm">{profile.academic_year}</div></div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}

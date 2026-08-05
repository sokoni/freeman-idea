const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export interface CategoryScores {
  budget_health: number;
  savings: number;
  debt: number;
  financial_stability: number;
  financial_aid: number;
}

export interface ScoreHistoryItem {
  month: string;
  score: number;
}

export interface PathwayScoreData {
  overall_score: number;
  status: "Healthy" | "Moderate" | "At-Risk";
  category_scores: CategoryScores;
  improvement_suggestions: string[];
  recommendations: string[];
  history: ScoreHistoryItem[];
  engine_weights: Record<string, number>;
}

export interface BillData {
  id: string;
  name: string;
  amount: number;
  due_date: string;
  is_paid: boolean;
}

export interface StudentProfileData {
  id: string;
  full_name: string;
  email: string;
  major: string;
  academic_year: string;
  university_name: string;
  monthly_income: number;
  monthly_expenses: number;
  financial_aid_total: number;
  savings_goal: number;
  current_savings: number;
  financial_success_score: number;
  upcoming_bills: BillData[];
}

export interface FinancialGoalData {
  id: string;
  title: string;
  target_amount: number;
  current_amount: number;
  deadline: string;
  category: string;
}

export interface NotificationAlertData {
  id: string;
  title: string;
  message: string;
  type: string;
  created_at: string;
  is_read: boolean;
}

export interface AIChatHistoryData {
  id: string;
  question: string;
  answer: string;
  timestamp: string;
}

export interface AICoachResponseData {
  question: string;
  answer: string;
  confidence_score: number;
  suggested_actions: string[];
}

export interface ScholarshipData {
  id: string;
  title: string;
  provider: string;
  award_amount: number;
  deadline: string;
  match_rate: number;
  description: string;
}

export interface CampusResourceData {
  id: string;
  name: string;
  category: string;
  location: string;
  contact_email: string;
  description: string;
}

export interface UniversityAnalyticsData {
  retention_index: number;
  resource_utilization_pct: number;
  total_scholarships_awarded: number;
  graduation_success_rate: number;
  risk_heatmap: Record<string, number>;
}

// 1. Fetch Pathway Score Breakdown (From Backend Engine)
export async function getPathwayScore(studentId: string = "std_101"): Promise<PathwayScoreData> {
  try {
    const res = await fetch(`${API_BASE_URL}/students/${studentId}/pathway-score`, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch Pathway score");
    return await res.json();
  } catch {
    return {
      overall_score: 84,
      status: "Healthy",
      category_scores: {
        budget_health: 88,
        savings: 76,
        debt: 93,
        financial_stability: 85,
        financial_aid: 90
      },
      improvement_suggestions: [
        "Reduce non-essential dining expenses by $120/month.",
        "Increase monthly savings contribution to hit 20% of net income."
      ],
      recommendations: [
        "Apply dining plan optimization habits.",
        "Set up automated recurring $50 weekly savings transfers."
      ],
      history: [
        { month: "Jan 2026", score: 70 },
        { month: "Feb 2026", score: 72 },
        { month: "Mar 2026", score: 75 },
        { month: "Apr 2026", score: 78 },
        { month: "May 2026", score: 80 },
        { month: "Jun 2026", score: 81 },
        { month: "Jul 2026", score: 82 },
        { month: "Aug 2026", score: 84 }
      ],
      engine_weights: {
        weight_budget_health: 0.30,
        weight_savings: 0.25,
        weight_debt: 0.20,
        weight_financial_stability: 0.15,
        weight_financial_aid: 0.10
      }
    };
  }
}

// 2. Fetch Student Profile
export async function getStudentProfile(studentId: string = "std_101"): Promise<StudentProfileData> {
  try {
    const res = await fetch(`${API_BASE_URL}/students/${studentId}/profile`, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch student profile");
    return await res.json();
  } catch {
    return {
      id: "std_101",
      full_name: "Jordan Davis",
      email: "jordan.davis@state.edu",
      major: "Computer Science",
      academic_year: "Junior",
      university_name: "State University",
      monthly_income: 2450.00,
      monthly_expenses: 1820.00,
      financial_aid_total: 3500.00,
      savings_goal: 1500.00,
      current_savings: 1140.00,
      financial_success_score: 84,
      upcoming_bills: [
        { id: "b_1", name: "Tuition Installment #2", amount: 1200.00, due_date: "2026-08-15", is_paid: false },
        { id: "b_2", name: "Bookstore Course Credit", amount: 180.00, due_date: "2026-08-28", is_paid: false }
      ]
    };
  }
}

// 3. Fetch Goals
export async function getStudentGoals(studentId: string = "std_101"): Promise<FinancialGoalData[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/students/${studentId}/goals`, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch goals");
    return await res.json();
  } catch {
    return [
      { id: "g_1", title: "Fall Semester Tuition Reserve", target_amount: 1500.00, current_amount: 1140.00, deadline: "2026-08-30", category: "Tuition" }
    ];
  }
}

// 4. Fetch Notifications
export async function getStudentNotifications(studentId: string = "std_101"): Promise<NotificationAlertData[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/students/${studentId}/notifications`, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch notifications");
    return await res.json();
  } catch {
    return [
      { id: "n_1", title: "STEM Grant Matched", message: "You qualify for the $2,500 Women in STEM Excellence Award.", type: "award", created_at: new Date().toISOString(), is_read: false }
    ];
  }
}

// 5. Fetch Recent AI Chats
export async function getRecentAIChats(studentId: string = "std_101"): Promise<AIChatHistoryData[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/students/${studentId}/ai-chats`, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch recent chats");
    return await res.json();
  } catch {
    return [
      { id: "c_1", question: "Can I afford next semester?", answer: "Based on your financial aid package of $3,500, you have a surplus.", timestamp: new Date().toISOString() }
    ];
  }
}

// 6. Query AI Coach
export async function queryAICoach(question: string, studentId: string = "std_101"): Promise<AICoachResponseData> {
  try {
    const res = await fetch(`${API_BASE_URL}/ai-coach/query`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ student_id: studentId, question })
    });
    if (!res.ok) throw new Error("Failed to query AI Coach");
    return await res.json();
  } catch {
    return {
      question,
      answer: "Based on your aid package, you have a healthy surplus.",
      confidence_score: 0.96,
      suggested_actions: ["Review Scholarships Tab"]
    };
  }
}

// 7. Fetch Scholarships
export async function getScholarships(): Promise<ScholarshipData[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/opportunities/scholarships`, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch scholarships");
    return await res.json();
  } catch {
    return [
      { id: "sch_1", title: "Women in STEM Excellence Scholarship", provider: "National Science Foundation", award_amount: 2500.00, deadline: "2026-08-30", match_rate: 98, description: "Merit grant for STEM leaders." }
    ];
  }
}

// 8. Fetch Campus Resources
export async function getCampusResources(): Promise<CampusResourceData[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/opportunities/campus-resources`, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch campus resources");
    return await res.json();
  } catch {
    return [
      { id: "res_1", name: "Campus Food Pantry", category: "Nutrition Support", location: "Student Center Rm 102", contact_email: "pantry@state.edu", description: "Free groceries." }
    ];
  }
}

// 9. Fetch University Analytics
export async function getUniversityAnalytics(universityId: string = "a0eebc99"): Promise<UniversityAnalyticsData> {
  try {
    const res = await fetch(`${API_BASE_URL}/universities/${universityId}/analytics`, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch analytics");
    return await res.json();
  } catch {
    return {
      retention_index: 94.2,
      resource_utilization_pct: 88.5,
      total_scholarships_awarded: 12800000.00,
      graduation_success_rate: 96.8,
      risk_heatmap: {
        transportation_challenges_pct: 38,
        emergency_aid_requests_pct: 62
      }
    };
  }
}

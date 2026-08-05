const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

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

// 1. Fetch Student Profile (Real REST API Endpoint)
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
        { id: "b_2", name: "Bookstore Course Credit", amount: 180.00, due_date: "2026-08-28", is_paid: false },
        { id: "b_3", name: "Campus Housing Fee", amount: 950.00, due_date: "2026-09-01", is_paid: false }
      ]
    };
  }
}

// 2. Fetch Student Goals
export async function getStudentGoals(studentId: string = "std_101"): Promise<FinancialGoalData[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/students/${studentId}/goals`, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch goals");
    return await res.json();
  } catch {
    return [
      { id: "g_1", title: "Fall Semester Tuition Reserve", target_amount: 1500.00, current_amount: 1140.00, deadline: "2026-08-30", category: "Tuition" },
      { id: "g_2", title: "Emergency Living Fund", target_amount: 1000.00, current_amount: 650.00, deadline: "2026-12-15", category: "Emergency" },
      { id: "g_3", title: "Tech & Textbook Fund", target_amount: 400.00, current_amount: 320.00, deadline: "2026-08-20", category: "Academic" }
    ];
  }
}

// 3. Fetch Notifications
export async function getStudentNotifications(studentId: string = "std_101"): Promise<NotificationAlertData[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/students/${studentId}/notifications`, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch notifications");
    return await res.json();
  } catch {
    return [
      { id: "n_1", title: "STEM Grant Matched", message: "You qualify for the $2,500 Women in STEM Excellence Award.", type: "award", created_at: new Date().toISOString(), is_read: false },
      { id: "n_2", title: "Tuition Installment #2 Warning", message: "Installment of $1,200.00 is due on August 15.", type="warning", created_at: new Date().toISOString(), is_read: false }
    ];
  }
}

// 4. Fetch Recent AI Chats
export async function getRecentAIChats(studentId: string = "std_101"): Promise<AIChatHistoryData[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/students/${studentId}/ai-chats`, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch recent chats");
    return await res.json();
  } catch {
    return [
      { id: "c_1", question: "Can I afford next semester?", answer: "Based on your financial aid package of $3,500 and monthly net balance of $630, you have a projected surplus of $1,280.", timestamp: new Date().toISOString() },
      { id: "c_2", question: "What scholarships match my profile?", answer: "I matched 3 high-probability awards: STEM Award ($2,500), Dean's Award ($3,000), Emergency Grant ($750).", timestamp: new Date().toISOString() }
    ];
  }
}

// 5. Query AI Financial Coach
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
      answer: "Based on your student financial aid package of $3,500 and current income of $2,450/mo, you have a healthy surplus.",
      confidence_score: 0.96,
      suggested_actions: ["Review Scholarships Tab", "Book Bursar Consultation"]
    };
  }
}

// 6. Fetch Scholarships
export async function getScholarships(): Promise<ScholarshipData[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/opportunities/scholarships`, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch scholarships");
    return await res.json();
  } catch {
    return [
      { id: "sch_1", title: "Women in STEM Excellence Scholarship", provider: "National Science Foundation", award_amount: 2500.00, deadline: "2026-08-30", match_rate: 98, description: "Merit grant for undergraduate STEM leaders in Computer Science." },
      { id: "sch_2", title: "Dean's Academic Leadership Award", provider: "State University Alumni Fund", award_amount: 3000.00, deadline: "2026-09-15", match_rate: 94, description: "Awarded to juniors with strong academic performance." }
    ];
  }
}

// 7. Fetch Campus Resources
export async function getCampusResources(): Promise<CampusResourceData[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/opportunities/campus-resources`, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch campus resources");
    return await res.json();
  } catch {
    return [
      { id: "res_1", name: "Campus Food Pantry", category: "Nutrition Support", location: "Student Center Rm 102", contact_email: "pantry@state.edu", description: "Free confidential groceries and meal vouchers for enrolled students." },
      { id: "res_2", name: "Emergency Housing Support", category: "Housing Assistance", location: "Bursar & Housing Office", contact_email: "housing-aid@state.edu", description: "Short-term emergency housing grants and off-campus rent assistance." }
    ];
  }
}

// 8. Fetch University Analytics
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
        emergency_aid_requests_pct: 62,
        unfunded_tuition_gap_pct: 54,
        food_insecurity_queries_pct: 21
      }
    };
  }
}

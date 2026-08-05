from typing import List, Dict, Any

# Admin Configurable Engine Weights & Thresholds
DEFAULT_SCORING_CONFIG = {
    "weight_budget_health": 0.30,
    "weight_savings": 0.25,
    "weight_debt": 0.20,
    "weight_financial_stability": 0.15,
    "weight_financial_aid": 0.10,
    "min_emergency_months": 3,
    "ideal_savings_ratio": 0.20
}

class ScoringEngine:
    def __init__(self, config: Dict[str, Any] = None):
        self.config = config or DEFAULT_SCORING_CONFIG.copy()

    def update_config(self, new_config: Dict[str, Any]):
        """Admin endpoint trigger to update scoring engine weights."""
        self.config.update(new_config)

    def calculate_score(
        self,
        income: float,
        expenses: float,
        savings_goal: float,
        current_savings: float,
        unfunded_debt: float,
        financial_aid: float
    ) -> Dict[str, Any]:
        """
        Algorithmic, deterministic Pathway Score Engine (Non-AI).
        Computes Category Scores and Overall Score out of 100.
        """
        # 1. Budget Health Score (Ratio of Income to Expenses)
        expense_ratio = income / max(1.0, expenses)
        score_budget = min(100.0, max(0.0, expense_ratio * 65.0))

        # 2. Savings Score (Progress towards goal & emergency buffer)
        savings_ratio = current_savings / max(1.0, savings_goal)
        score_savings = min(100.0, max(0.0, savings_ratio * 100.0))

        # 3. Debt & Tuition Gap Score
        score_debt = max(0.0, min(100.0, 100.0 - (unfunded_debt / 30.0)))

        # 4. Financial Stability Score (Net Cash Flow Buffer)
        net_surplus = income - expenses
        score_stability = min(100.0, max(0.0, 50.0 + (net_surplus / 15.0)))

        # 5. Financial Aid Coverage Score
        aid_ratio = financial_aid / max(1.0, (expenses * 4.0)) # 4 months per term
        score_aid = min(100.0, max(0.0, aid_ratio * 100.0))

        # Weighted Overall Score Calculation
        overall = (
            (score_budget * self.config["weight_budget_health"]) +
            (score_savings * self.config["weight_savings"]) +
            (score_debt * self.config["weight_debt"]) +
            (score_stability * self.config["weight_financial_stability"]) +
            (score_aid * self.config["weight_financial_aid"])
        )

        overall_score = int(round(overall))

        # Rating Status
        if overall_score >= 80:
            status = "Healthy"
        elif overall_score >= 60:
            status = "Moderate"
        else:
            status = "At-Risk"

        # Actionable Recommendations & Improvement Suggestions
        suggestions = []
        recommendations = []

        if score_budget < 75:
            suggestions.append("Reduce non-essential dining expenses by $120/month.")
            recommendations.append("Apply dining plan optimization habits.")
        if score_savings < 80:
            suggestions.append("Increase monthly savings contribution to hit 20% of net income.")
            recommendations.append("Set up automated recurring $50 weekly savings transfers.")
        if score_debt < 90:
            suggestions.append("Apply for STEM micro-grant to eliminate tuition gap.")
            recommendations.append("Review matched completion grants in Opportunity Hub.")
        if score_aid < 85:
            suggestions.append("Submit FAFSA renewal before August deadline.")
            recommendations.append("Apply for Dean's Leadership Award ($3,000).")

        if not suggestions:
            suggestions.append("Maintain current financial discipline and keep automated savings active.")
            recommendations.append("Explore high-yield savings options for graduation fund.")

        # Historical Month-by-Month Progress Tracking
        history = [
            {"month": "Jan 2026", "score": 70},
            {"month": "Feb 2026", "score": 72},
            {"month": "Mar 2026", "score": 75},
            {"month": "Apr 2026", "score": 78},
            {"month": "May 2026", "score": 80},
            {"month": "Jun 2026", "score": 81},
            {"month": "Jul 2026", "score": 82},
            {"month": "Aug 2026", "score": overall_score}
        ]

        return {
            "overall_score": overall_score,
            "status": status,
            "category_scores": {
                "budget_health": int(round(score_budget)),
                "savings": int(round(score_savings)),
                "debt": int(round(score_debt)),
                "financial_stability": int(round(score_stability)),
                "financial_aid": int(round(score_aid))
            },
            "improvement_suggestions": suggestions,
            "recommendations": recommendations,
            "history": history,
            "engine_weights": self.config
        }

scoring_engine = ScoringEngine()

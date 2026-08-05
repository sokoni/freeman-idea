"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getPathwayScore, PathwayScoreData } from "@/lib/api";
import {
  TrendingUp,
  Wallet,
  PiggyBank,
  CreditCard,
  ShieldCheck,
  Award,
  Sparkles,
  Lightbulb,
  CheckCircle2,
  Calendar,
  Sliders,
} from "lucide-react";

export function PathwayScoreView() {
  const [scoreData, setScoreData] = useState<PathwayScoreData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchScore() {
      try {
        const data = await getPathwayScore("std_101");
        setScoreData(data);
      } catch (err) {
        console.error("Error loading Pathway score:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchScore();
  }, []);

  if (loading || !scoreData) {
    return (
      <div className="py-20 text-center text-gray-400">
        <Sparkles className="w-8 h-8 animate-spin text-emerald-light mx-auto mb-3" />
        <p className="text-sm font-heading font-semibold">Computing Algorithmic Pathway Score from REST Backend...</p>
      </div>
    );
  }

  const { overall_score, status, category_scores, improvement_suggestions, recommendations, history, engine_weights } = scoreData;

  const categories = [
    { key: "budget_health", label: "Budget Health", score: category_scores.budget_health, icon: Wallet, color: "bg-emerald text-emerald-light", weight: engine_weights.weight_budget_health },
    { key: "savings", label: "Savings & Reserves", score: category_scores.savings, icon: PiggyBank, color: "bg-gold text-gold-light", weight: engine_weights.weight_savings },
    { key: "debt", label: "Debt & Tuition Gap", score: category_scores.debt, icon: CreditCard, color: "bg-blue-500 text-blue-400", weight: engine_weights.weight_debt },
    { key: "financial_stability", label: "Financial Stability", score: category_scores.financial_stability, icon: ShieldCheck, color: "bg-purple-500 text-purple-400", weight: engine_weights.weight_financial_stability },
    { key: "financial_aid", label: "Financial Aid Coverage", score: category_scores.financial_aid, icon: Award, color: "bg-teal-500 text-teal-400", weight: engine_weights.weight_financial_aid },
  ];

  return (
    <div className="space-y-8 font-body">
      {/* Top Banner & Dial */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Animated Score Gauge Dial */}
        <div className="lg:col-span-5 glass-card rounded-3xl p-8 border border-white/15 text-center shadow-2xl relative">
          <div className="text-xs font-bold uppercase tracking-widest text-emerald-light mb-2">Algorithmic Engine (Non-AI)</div>
          <h3 className="font-heading font-extrabold text-2xl text-white mb-6">Pathway Financial Score</h3>

          {/* Animated SVG Gauge Chart */}
          <div className="relative w-48 h-48 mx-auto flex items-center justify-center mb-6">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="8" className="text-white/10" fill="transparent" />
              <motion.circle
                cx="50"
                cy="50"
                r="42"
                stroke="url(#scoreGradient)"
                strokeWidth="8"
                strokeDasharray="264"
                initial={{ strokeDashoffset: 264 }}
                animate={{ strokeDashoffset: 264 - (264 * overall_score) / 100 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                strokeLinecap="round"
                fill="transparent"
              />
              <defs>
                <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#2E8B57" />
                  <stop offset="100%" stopColor="#FFC72C" />
                </linearGradient>
              </defs>
            </svg>

            <div className="absolute flex flex-col items-center">
              <span className="font-heading font-extrabold text-5xl text-white">{overall_score}</span>
              <span className="text-[10px] text-gray-400 font-mono mt-1">OUT OF 100</span>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-extrabold bg-emerald/20 border border-emerald/40 text-emerald-light">
            <span className="w-2 h-2 rounded-full bg-emerald-light animate-pulse" />
            <span>Financial Rating: {status}</span>
          </div>
        </div>

        {/* Categories Breakdown */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex justify-between items-center">
            <h4 className="font-heading font-bold text-white text-lg">Category Scores & Configurable Weights</h4>
            <span className="text-xs text-gray-400">Weighted Algorithmic Formula</span>
          </div>

          <div className="space-y-3">
            {categories.map((cat) => {
              const IconComp = cat.icon;
              return (
                <div key={cat.key} className="bg-midnight-dark/80 p-4 rounded-2xl border border-white/10 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2.5">
                      <div className={`p-2 rounded-lg bg-white/10 text-white`}>
                        <IconComp className="w-4 h-4" />
                      </div>
                      <span className="font-heading font-bold text-white text-sm">{cat.label}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-400 font-mono text-[11px]">Weight: {cat.weight * 100}%</span>
                      <span className="font-heading font-extrabold text-white text-base">{cat.score} <span className="text-xs text-gray-400">/ 100</span></span>
                    </div>
                  </div>

                  {/* Category Animated Bar Meter */}
                  <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${cat.score}%` }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-emerald to-gold rounded-full"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Progress History & Animated Line Chart */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/15 shadow-xl space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h4 className="font-heading font-bold text-white text-lg flex items-center gap-2">
              <Calendar className="w-5 h-5 text-emerald-light" /> Progress History & Historical Tracking
            </h4>
            <p className="text-xs text-gray-400">Month-by-month historical score progression tracking from backend engine.</p>
          </div>
          <span className="text-xs text-emerald-light font-bold">↑ +14 Points Since Jan 2026</span>
        </div>

        {/* Animated Bar History Chart */}
        <div className="flex items-end justify-between gap-2 h-44 pt-6 px-4 border-b border-white/10">
          {history.map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(h.score / 100) * 100}%` }}
                transition={{ duration: 0.8, delay: i * 0.08 }}
                className="w-full max-w-[36px] bg-gradient-to-t from-emerald to-gold rounded-t-lg relative group"
              >
                <div className="opacity-0 group-hover:opacity-100 absolute -top-7 left-1/2 -translate-x-1/2 bg-midnight border border-white/20 px-2 py-0.5 rounded text-[10px] text-white font-bold transition-opacity">
                  {h.score}
                </div>
              </motion.div>
              <span className="text-[11px] text-gray-400 font-mono">{h.month.split(" ")[0]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Improvement Suggestions & Actionable Recommendations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Suggestions */}
        <div className="glass-card rounded-3xl p-6 border border-white/15 space-y-4">
          <h4 className="font-heading font-bold text-white text-base flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-gold-light" /> Improvement Suggestions
          </h4>
          <div className="space-y-3">
            {improvement_suggestions.map((sug, i) => (
              <div key={i} className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-xs text-gray-300 flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-gold-light flex-shrink-0 mt-0.5" />
                <span>{sug}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="glass-card rounded-3xl p-6 border border-white/15 space-y-4">
          <h4 className="font-heading font-bold text-white text-base flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-light" /> Actionable Recommendations
          </h4>
          <div className="space-y-3">
            {recommendations.map((rec, i) => (
              <div key={i} className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-xs text-gray-300 flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-light flex-shrink-0 mt-0.5" />
                <span>{rec}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

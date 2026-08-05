"use client";

import { motion } from "framer-motion";
import { Wallet, Bot, Award, GraduationCap, Building2, TrendingUp, Shield, Sparkles } from "lucide-react";

const mainFeatures = [
  {
    icon: Wallet,
    iconBg: "bg-emerald/20 text-emerald-light",
    title: "Financial Wellness Score",
    subtitle: "Real-Time Cash Flow & Habit Builder",
    desc: "Understand your overall financial health with our automated Financial Success Score, cash flow tracking, and custom expense projections.",
    bullets: ["Real-time cash flow monitoring", "Predictive tuition gap alerts", "Custom habit formation tracking"]
  },
  {
    icon: Bot,
    iconBg: "bg-gold/20 text-gold-light",
    title: "AI Financial Coach",
    subtitle: "24/7 Confidential Advising",
    desc: "Receive instant, non-judgmental guidance on complex financial choices: tuition affordability, internship offers, and emergency aid.",
    bullets: ["Instant answers to cost questions", "Tailored step-by-step action plans", "100% confidential & FERPA-aligned"]
  },
  {
    icon: Award,
    iconBg: "bg-blue-500/20 text-blue-400",
    title: "Smart Scholarship Finder",
    subtitle: "Matched Aid & Emergency Grants",
    desc: "Discover personalized scholarships, emergency completion grants, and campus employment opportunities tailored to your major.",
    bullets: ["Match probability scoring", "Direct fast-track application links", "Emergency completion micro-grants"]
  },
  {
    icon: Building2,
    iconBg: "bg-purple-500/20 text-purple-400",
    title: "Campus Resource Navigator",
    subtitle: "Food, Housing & Mental Health Aid",
    desc: "Direct, dignified access to institutional support programs like campus food pantries, emergency housing, and transit passes.",
    bullets: ["Direct coordinator contact", "Discreet application submissions", "Comprehensive support maps"]
  }
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative bg-midnight-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-light">Core Platform Capabilities</span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white">
            Built for Students. <span className="text-gradient">Powered for Institutions.</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            Transforming financial stress into clear, achievable graduation milestones.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {mainFeatures.map((feat, idx) => {
            const IconComponent = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card rounded-3xl p-8 border border-white/15 hover:border-emerald/40 transition-all duration-300 shadow-xl relative overflow-hidden group"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-4 rounded-2xl ${feat.iconBg}`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{feat.subtitle}</span>
                    <h3 className="font-heading font-extrabold text-2xl text-white mt-0.5">{feat.title}</h3>
                  </div>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed mb-6 font-body">
                  {feat.desc}
                </p>

                <ul className="space-y-2.5">
                  {feat.bullets.map((b, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-xs text-gray-300">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-light flex-shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

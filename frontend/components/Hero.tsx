"use client";

import { motion } from "framer-motion";
import { Shield, Sparkles, GraduationCap, ArrowRight, Lock, Award, Bot } from "lucide-react";

interface HeroProps {
  onOpenDemoModal: () => void;
}

export function Hero({ onOpenDemoModal }: HeroProps) {
  return (
    <section id="home" className="relative pt-36 pb-20 overflow-hidden min-h-screen flex items-center">
      {/* Abstract Gradient Backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-emerald/20 via-midnight-light/40 to-gold/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Feature Badges Row */}
            <div className="flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald/15 border border-emerald/30 text-emerald-light backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-emerald-light animate-pulse" />
                AI Powered
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-gold/15 border border-gold/30 text-gold-light backdrop-blur-md">
                <Shield className="w-3.5 h-3.5 text-gold-light" />
                FERPA-Aware
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-500/15 border border-blue-500/30 text-blue-400 backdrop-blur-md">
                <GraduationCap className="w-3.5 h-3.5 text-blue-400" />
                University Ready
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-purple-500/15 border border-purple-500/30 text-purple-400 backdrop-blur-md">
                <Lock className="w-3.5 h-3.5 text-purple-400" />
                Privacy First
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.15] text-white">
              AI-Powered Student <br />
              <span className="text-gradient">Financial Wellness</span> <br />
              for Higher Education
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl leading-relaxed font-body">
              Help students discover scholarships, campus resources, financial wellness tools, and career opportunities while providing universities with privacy-conscious insights that improve retention and graduation outcomes.
            </p>

            {/* CTA Action Group */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={onOpenDemoModal}
                className="px-8 py-4 rounded-full font-heading font-bold text-base text-white bg-gradient-to-r from-emerald to-emerald-light shadow-xl shadow-emerald/30 hover:scale-105 transition-all flex items-center gap-3"
              >
                <span>Request a Demo</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href="#how-it-works"
                className="px-8 py-4 rounded-full font-heading font-semibold text-base text-white bg-white/5 border border-white/15 hover:bg-white/10 backdrop-blur-md transition-all flex items-center gap-2"
              >
                <span>See How It Works</span>
              </a>
            </div>
          </div>

          {/* Right Floating Dashboard Mockup */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="glass-card rounded-3xl p-6 sm:p-8 relative shadow-2xl border border-white/15"
            >
              {/* Profile Card Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-emerald to-gold flex items-center justify-center font-bold text-white shadow-md">
                    JD
                  </div>
                  <div>
                    <div className="font-heading font-bold text-white text-base">Jordan Davis</div>
                    <div className="text-xs text-gray-400">Junior · Computer Science</div>
                  </div>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald/20 border border-emerald/40 text-emerald-light">
                  Spring 2026
                </span>
              </div>

              {/* Financial Score Dial */}
              <div className="bg-midnight-dark/70 rounded-2xl p-5 mb-6 border border-white/10">
                <div className="flex justify-between items-center text-xs text-gray-400 mb-2">
                  <span>Financial Success Score</span>
                  <span className="text-emerald-light font-bold">↑ +14 pts term</span>
                </div>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="font-heading font-extrabold text-4xl text-white">84</span>
                  <span className="text-sm text-gray-400">/ 100</span>
                  <span className="ml-auto text-xs font-bold px-2.5 py-1 rounded-full bg-emerald/20 text-emerald-light">Healthy</span>
                </div>
                <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald to-gold rounded-full w-[84%]" />
                </div>
              </div>

              {/* Mini Metrics Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/5 p-3.5 rounded-xl border border-white/5">
                  <span className="block text-xs text-gray-400 mb-1">Monthly Income</span>
                  <span className="font-heading font-bold text-emerald-light text-lg">$2,450</span>
                </div>
                <div className="bg-white/5 p-3.5 rounded-xl border border-white/5">
                  <span className="block text-xs text-gray-400 mb-1">Est. Expenses</span>
                  <span className="font-heading font-bold text-gold-light text-lg">$1,820</span>
                </div>
              </div>

              {/* Floating Badge Top Right */}
              <motion.div
                animate={{ y: [-4, 6, -4] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 bg-midnight/90 border border-white/20 backdrop-blur-xl p-3.5 rounded-2xl shadow-2xl flex items-center gap-3"
              >
                <div className="p-2 rounded-xl bg-gold/20 text-gold-light">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">STEM Grant Matched</div>
                  <div className="text-[11px] text-gray-400">$2,500 Award Available</div>
                </div>
              </motion.div>

              {/* Floating Badge Bottom Left */}
              <motion.div
                animate={{ y: [4, -6, 4] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -left-6 bg-midnight/90 border border-white/20 backdrop-blur-xl p-3.5 rounded-2xl shadow-2xl flex items-center gap-3"
              >
                <div className="p-2 rounded-xl bg-emerald/20 text-emerald-light">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">AI Financial Insights</div>
                  <div className="text-[11px] text-gray-400">Tuition installment #2 clear!</div>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

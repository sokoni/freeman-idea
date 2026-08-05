"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, GraduationCap, Building2 } from "lucide-react";

interface CTABannerProps {
  onOpenDemoModal: () => void;
}

export function CTABanner({ onOpenDemoModal }: CTABannerProps) {
  return (
    <section className="py-20 relative bg-midnight-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="glass-card rounded-3xl p-10 sm:p-16 border border-emerald/40 bg-gradient-to-r from-emerald/20 via-midnight/80 to-gold/20 text-center relative overflow-hidden shadow-2xl">
          
          <div className="max-w-3xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-emerald/20 text-emerald-light border border-emerald/40">
              <GraduationCap className="w-4 h-4" /> Ready for Higher Education
            </span>

            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white leading-tight">
              Ready to Transform Student <br />
              <span className="text-gradient">Financial Success & Retention?</span>
            </h2>

            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
              Join over 50,000 students and 120+ higher education institutions using Pathway AI to turn financial challenges into graduation success.
            </p>

            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <button
                onClick={onOpenDemoModal}
                className="px-8 py-4 rounded-full font-heading font-bold text-base text-white bg-gradient-to-r from-emerald to-emerald-light shadow-xl shadow-emerald/30 hover:scale-105 transition-all flex items-center gap-2"
              >
                <span>Schedule University Demo</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href="#students"
                className="px-8 py-4 rounded-full font-heading font-semibold text-base text-white bg-white/10 border border-white/20 hover:bg-white/20 backdrop-blur-md transition-all"
              >
                Explore Student Portal
              </a>
            </div>

            <div className="flex items-center justify-center gap-6 pt-4 text-xs text-gray-400">
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-light" /> FERPA Compliant</span>
              <span>•</span>
              <span className="flex items-center gap-1.5"><Building2 className="w-4 h-4 text-gold-light" /> 2-4 Week Deployment</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

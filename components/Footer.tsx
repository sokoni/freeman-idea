"use client";

import { GraduationCap, ShieldCheck, Lock, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-midnight-dark border-t border-white/10 pt-16 pb-12 text-sm text-gray-400 font-body">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald to-midnight p-2 flex items-center justify-center text-gold shadow-md">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="font-heading font-extrabold text-xl text-white">
                Pathway <span className="text-emerald-light">AI</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
              Turning Financial Challenges into Graduation Success. The AI intelligence layer for student financial wellness and institutional retention analytics.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald/15 text-emerald-light border border-emerald/30">
                <ShieldCheck className="w-3.5 h-3.5" /> FERPA Compliant
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gold/15 text-gold-light border border-gold/30">
                <Lock className="w-3.5 h-3.5" /> SOC 2 Certified
              </span>
            </div>
          </div>

          {/* Column 1: Platform */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-white text-xs uppercase tracking-wider">Platform</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#students" className="hover:text-white transition-colors">Financial Success Score</a></li>
              <li><a href="#students" className="hover:text-white transition-colors">AI Financial Coach</a></li>
              <li><a href="#students" className="hover:text-white transition-colors">Scholarship Matcher</a></li>
              <li><a href="#students" className="hover:text-white transition-colors">Budget Planner</a></li>
              <li><a href="#students" className="hover:text-white transition-colors">Campus Resources</a></li>
            </ul>
          </div>

          {/* Column 2: Solutions */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-white text-xs uppercase tracking-wider">Solutions</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#universities" className="hover:text-white transition-colors">Student Retention Analytics</a></li>
              <li><a href="#universities" className="hover:text-white transition-colors">Risk Indicators Heatmap</a></li>
              <li><a href="#universities" className="hover:text-white transition-colors">SIS Integration</a></li>
              <li><a href="#universities" className="hover:text-white transition-colors">Financial Aid Alignment</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Enterprise Deployment</a></li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-white text-xs uppercase tracking-wider">Company & Legal</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#about" className="hover:text-white transition-colors">About Pathway AI</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">FERPA Compliance Guide</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">Security Whitepaper</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Status Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <div className="flex items-center gap-2 text-gray-400">
            <span>© 2026 Pathway AI, Inc. Built with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            <span>for higher education.</span>
          </div>

          {/* Systems Status Badge (Vercel Style) */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300">
            <span className="w-2 h-2 rounded-full bg-emerald-light animate-pulse" />
            <span className="font-mono text-[11px]">All Systems Normal · API v1.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

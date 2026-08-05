"use client";

import { Shield, TrendingUp, Users, Award, AlertTriangle } from "lucide-react";

export function UniversityAnalytics() {
  return (
    <section id="universities" className="py-20 bg-midnight-dark/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-light">Institutional Intelligence</span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white mt-2">
            University Analytics & Retention Dashboard
          </h2>
          <p className="text-gray-400 text-base mt-3">
            Aggregated, privacy-conscious data to identify barriers earlier and measure financial wellness initiative impact.
          </p>
        </div>

        {/* Dashboard Card */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/15 shadow-2xl">
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-6 border-b border-white/10">
            <div>
              <h3 className="font-heading font-bold text-white text-lg">State University Financial Wellness Overview</h3>
              <p className="text-xs text-gray-400">Spring 2026 Term · 14,200 Enrolled Undergraduates</p>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald/15 border border-emerald/30 text-emerald-light text-xs font-semibold">
              <Shield className="w-4 h-4" />
              <span>FERPA Compliant · Aggregated Insights Only</span>
            </div>
          </div>

          {/* Metric Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-midnight-dark/70 p-5 rounded-2xl border border-white/10">
              <div className="flex items-center justify-between text-gray-400 text-xs mb-2">
                <span>Retention Index</span>
                <TrendingUp className="w-4 h-4 text-emerald-light" />
              </div>
              <div className="font-heading font-extrabold text-3xl text-emerald-light">94.2%</div>
              <span className="text-xs text-emerald-light font-bold">↑ +5.8% YoY Persistence Lift</span>
            </div>

            <div className="bg-midnight-dark/70 p-5 rounded-2xl border border-white/10">
              <div className="flex items-center justify-between text-gray-400 text-xs mb-2">
                <span>Resource Utilization</span>
                <Users className="w-4 h-4 text-gold-light" />
              </div>
              <div className="font-heading font-extrabold text-3xl text-gold-light">88.5%</div>
              <span className="text-xs text-gray-400">3,420 Active Emergency Grants</span>
            </div>

            <div className="bg-midnight-dark/70 p-5 rounded-2xl border border-white/10">
              <div className="flex items-center justify-between text-gray-400 text-xs mb-2">
                <span>Scholarships Matched</span>
                <Award className="w-4 h-4 text-blue-400" />
              </div>
              <div className="font-heading font-extrabold text-3xl text-white">$12.8M</div>
              <span className="text-xs text-gray-400">Total Awarded this Term</span>
            </div>

            <div className="bg-midnight-dark/70 p-5 rounded-2xl border border-white/10">
              <div className="flex items-center justify-between text-gray-400 text-xs mb-2">
                <span>At-Risk Indicators</span>
                <AlertTriangle className="w-4 h-4 text-purple-400" />
              </div>
              <div className="font-heading font-extrabold text-3xl text-purple-400">142</div>
              <span className="text-xs text-purple-400 font-bold">-67 Students vs Last Term</span>
            </div>
          </div>

          {/* Risk Indicators Heatmap */}
          <div className="bg-midnight-dark/70 p-6 rounded-2xl border border-white/10">
            <h4 className="font-heading font-bold text-white text-base mb-4">Financial Risk Indicators & Heatmap</h4>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs text-gray-300 mb-1">
                  <span>Emergency Aid Requests</span>
                  <span className="font-bold text-red-400">62% High Indicator</span>
                </div>
                <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-red-500 rounded-full w-[62%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-gray-300 mb-1">
                  <span>Unfunded Tuition Gap &gt; $1,000</span>
                  <span className="font-bold text-gold-light">54% Moderate Indicator</span>
                </div>
                <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gold rounded-full w-[54%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-gray-300 mb-1">
                  <span>Transportation Challenges</span>
                  <span className="font-bold text-gold-light">38% Moderate Indicator</span>
                </div>
                <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gold rounded-full w-[38%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-gray-300 mb-1">
                  <span>Food Insecurity Queries</span>
                  <span className="font-bold text-emerald-light">21% Low Indicator</span>
                </div>
                <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald rounded-full w-[21%]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

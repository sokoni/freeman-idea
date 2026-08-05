"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle, Shield, Sparkles } from "lucide-react";

const faqs = [
  {
    q: "Is Pathway AI intended to replace our university's current SIS or Financial Aid software?",
    a: "No. Pathway AI is explicitly designed as an intelligence and engagement layer that integrates with your existing campus software (SIS, Bursar, Financial Aid, LMS, Career Services). It enhances the value of your current technology investment."
  },
  {
    q: "How does Pathway AI protect student privacy and ensure FERPA compliance?",
    a: "Privacy is central to Pathway AI. Institutional dashboards focus strictly on aggregated, anonymized trends (e.g. percentage of students with transportation challenges). Individual student information is accessible only through approved institutional workflows and permissions."
  },
  {
    q: "How does the AI Financial Coach generate personalized recommendations?",
    a: "The AI Coach analyzes available student financial aid packages, term expenses, and goals (with student consent) to calculate a Financial Success Score and match eligible scholarships, campus jobs, and emergency grants."
  },
  {
    q: "Is Pathway AI free for college students?",
    a: "Yes! Students always access Pathway AI for free. Higher education institutions invest in the platform to unlock institutional analytics, system integrations, and retention early-warning tools."
  },
  {
    q: "How fast can an institution deploy Pathway AI?",
    a: "Pathway AI can be deployed in as little as 2 to 4 weeks with our pre-built SIS integrations and Single Sign-On (SSO / SAML 2.0) support."
  }
];

export function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 relative bg-midnight-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-light">Common Questions</span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-400 text-base">
            Everything you need to know about Pathway AI student wellness and institutional integration.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="glass-card rounded-2xl border border-white/15 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex justify-between items-center gap-4 focus:outline-none"
                >
                  <span className="font-heading font-bold text-white text-base sm:text-lg">
                    {item.q}
                  </span>
                  <div className={`p-1.5 rounded-full bg-white/10 text-gray-300 transition-transform duration-300 ${isOpen ? "rotate-180 text-emerald-light" : ""}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-gray-300 text-sm leading-relaxed border-t border-white/5 font-body">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

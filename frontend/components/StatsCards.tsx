"use client";

import { motion } from "framer-motion";
import { TrendingUp, GraduationCap, Building2, Trophy } from "lucide-react";

const stats = [
  {
    title: "Student Retention",
    value: "94.2%",
    tag: "+12.4% YoY",
    tagColor: "bg-emerald/20 text-emerald-light",
    icon: TrendingUp,
    iconBg: "bg-emerald/20 text-emerald-light",
    desc: "Increase in semester-to-semester student persistence rate.",
  },
  {
    title: "Scholarship Engagement",
    value: "88.5%",
    tag: "$12.8M Awarded",
    tagColor: "bg-gold/20 text-gold-light",
    icon: GraduationCap,
    iconBg: "bg-gold/20 text-gold-light",
    desc: "Application & match rate for targeted financial aid.",
  },
  {
    title: "Campus Resource Usage",
    value: "91.0%",
    tag: "3.4x Utilization",
    tagColor: "bg-blue-500/20 text-blue-400",
    icon: Building2,
    iconBg: "bg-blue-500/20 text-blue-400",
    desc: "Uptake in food pantry, housing, and emergency support.",
  },
  {
    title: "Graduation Success",
    value: "96.8%",
    tag: "+18.6% Lift",
    tagColor: "bg-purple-500/20 text-purple-400",
    icon: Trophy,
    iconBg: "bg-purple-500/20 text-purple-400",
    desc: "On-time degree completion rate among active students.",
  },
];

export function StatsCards() {
  return (
    <section className="py-12 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card rounded-2xl p-6 hover:-translate-y-1.5 transition-all duration-300 border border-white/15 shadow-xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${item.iconBg}`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className={`text-xs font-extrabold px-2.5 py-1 rounded-full ${item.tagColor}`}>
                    {item.tag}
                  </span>
                </div>
                <div className="font-heading font-extrabold text-3xl text-white mb-1">
                  {item.value}
                </div>
                <div className="font-heading font-bold text-base text-gray-200 mb-1">
                  {item.title}
                </div>
                <p className="text-xs text-gray-400 leading-relaxed font-body">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Star, Quote, GraduationCap, Building2 } from "lucide-react";

const testimonials = [
  {
    quote: "Pathway AI matched me with a $2,500 STEM scholarship I had no idea existed. The AI Coach helped me build a realistic budget so I could focus on my Computer Science degree without financial panic.",
    author: "Jordan Davis",
    role: "Junior · Computer Science",
    institution: "State University",
    avatarBg: "bg-gradient-to-tr from-emerald to-midnight",
    rating: 5,
    tag: "Student Impact"
  },
  {
    quote: "Before Pathway AI, we struggled to identify students facing tuition bottlenecks until it was too late. The privacy-conscious analytics gave our advising team actionable insights that boosted our 2nd-year retention by 5.8%.",
    author: "Dr. Sarah Jenkins",
    role: "Vice President of Student Success",
    institution: "Metropolitan State University",
    avatarBg: "bg-gradient-to-tr from-gold to-midnight",
    rating: 5,
    tag: "Institutional Leader"
  },
  {
    quote: "The emergency assistance navigator connected over 400 of our students to food pantry vouchers and emergency housing grants this semester. It seamlessly enhanced our existing SIS software.",
    author: "Marcus Vance",
    role: "Director of Financial Aid",
    institution: "Central Tech College",
    avatarBg: "bg-gradient-to-tr from-blue-500 to-midnight",
    rating: 5,
    tag: "Financial Aid Office"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 relative bg-midnight-dark/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-light">Proven Results</span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white">
            Loved by Students. <span className="text-gradient">Trusted by Universities.</span>
          </h2>
          <p className="text-gray-400 text-base">
            Discover how Pathway AI transforms student lives and institutional outcomes.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <motion.div
              key={item.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card rounded-3xl p-8 border border-white/15 shadow-xl flex flex-col justify-between relative"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-gold">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-white/10 text-gray-300">
                    {item.tag}
                  </span>
                </div>

                <Quote className="w-8 h-8 text-emerald-light/30" />

                <p className="text-gray-300 text-sm leading-relaxed font-body italic">
                  "{item.quote}"
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10 flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${item.avatarBg} flex items-center justify-center font-bold text-white text-xs shadow-md`}>
                  {item.author.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="font-heading font-bold text-white text-sm">{item.author}</div>
                  <div className="text-xs text-gray-400">{item.role}</div>
                  <div className="text-[11px] text-emerald-light font-semibold">{item.institution}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

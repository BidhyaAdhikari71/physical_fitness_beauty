import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ChevronDown } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" } }),
};

const PROGRAMS = [
  {
    id: "strength",
    emoji: "💪",
    title: "Strength & Hypertrophy",
    summary: "Build functional strength, increase muscle mass and improve daily performance.",
    duration: "12–24 week progressive cycles",
    who: "Beginners, intermediate lifters and athletes.",
    color: "from-red-600/20 to-transparent",
    details: [
      "Periodized strength training with compound lifts (squat, deadlift, press) and accessory work.",
      "Individualized loading and deload weeks to avoid plateaus.",
      "Nutrition framework for muscle gain or body recomposition.",
      "Optional 1:1 coach check-ins and form clinics.",
    ],
  },
  {
    id: "fatloss",
    emoji: "🔥",
    title: "Fat Loss & Recomposition",
    summary: "A sustainable, evidence-based program to reduce body fat while protecting lean mass.",
    duration: "8–16 weeks (scalable)",
    who: "Anyone focused on fat reduction while keeping strength.",
    color: "from-orange-600/20 to-transparent",
    details: [
      "Structured resistance training + calibrated cardio.",
      "Calorie & protein targets, habit-based coaching.",
      "Weekly progress reviews and metabolic adaptation management.",
      "Lifestyle and sleep optimization advice.",
    ],
  },
  {
    id: "hiit",
    emoji: "⚡",
    title: "HIIT & Conditioning",
    summary: "High-intensity intervals to improve cardiovascular fitness and metabolic conditioning.",
    duration: "4–12 week microcycles",
    who: "People short on time who want metabolic improvements.",
    color: "from-yellow-600/20 to-transparent",
    details: [
      "Scientifically designed interval sessions and pacing protocols.",
      "Scalable intensity for beginners to athletes.",
      "Heart-rate based tracking and recovery guidance.",
      "Optional group classes for added motivation.",
    ],
  },
  {
    id: "yoga",
    emoji: "🧘",
    title: "Yoga, Mobility & Recovery",
    summary: "Increase range of motion, reduce aches and speed recovery through mobility-focused sessions.",
    duration: "Ongoing weekly classes",
    who: "Those seeking flexibility, pain reduction and better movement patterns.",
    color: "from-teal-600/20 to-transparent",
    details: [
      "Dynamic mobility flows and targeted soft-tissue work.",
      "Breath control and mindfulness practices.",
      "Injury-prevention progressions and corrective strategies.",
      "Combine with strength programs for balanced results.",
    ],
  },
];

const ADDONS = [
  { title: "Nutrition Coaching", desc: "Custom meal plans, macro coaching and accountability calls with our nutritionist." },
  { title: "1-on-1 Personal Training", desc: "Private sessions tailored for technique, rehab, or rapid progress." },
  { title: "Recovery & Beauty Services", desc: "Infrared therapy, massage and aesthetic treatments to support recovery and wellbeing." },
  { title: "Small Group Training", desc: "Cohort-based training for motivation, efficiency and community accountability." },
];

function ProgramCard({ p, index }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      custom={index * 0.5}
      className={`bg-[#0d0d0d] border border-white/5 rounded-2xl overflow-hidden hover:border-red-500/20 transition-all`}
    >
      <div className={`bg-gradient-to-br ${p.color} p-6 pb-4`}>
        <span className="text-4xl block mb-3">{p.emoji}</span>
        <h3 className="text-xl font-black mb-1">{p.title}</h3>
        <p className="text-gray-400 text-sm">{p.summary}</p>
      </div>

      <div className="p-6">
        <div className="flex gap-4 mb-4 text-xs text-gray-500">
          <span><strong className="text-gray-300">Duration:</strong> {p.duration}</span>
        </div>
        <p className="text-xs text-gray-500 mb-4"><strong className="text-gray-400">For:</strong> {p.who}</p>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 text-red-400 text-sm font-semibold mb-4 hover:text-red-300 transition-colors"
        >
          {expanded ? "Hide details" : "View details"}
          <motion.div animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown size={16} />
          </motion.div>
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-2 mb-4 overflow-hidden"
            >
              {p.details.map((d, i) => (
                <li key={i} className="flex gap-2 text-sm text-gray-400">
                  <Check size={14} className="text-red-500 mt-0.5 shrink-0" />
                  {d}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>

        <div className="flex gap-3 pt-2 border-t border-white/5">
          <button className="flex-1 py-2.5 bg-red-600 hover:bg-red-500 text-white rounded font-bold text-sm tracking-wide transition-all">
            ENROLL NOW
          </button>
          <button className="px-4 py-2.5 border border-white/10 hover:border-white/30 text-gray-400 hover:text-white rounded font-semibold text-sm transition-all">
            Trial
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function Programs() {
  return (
    <main className="bg-[#0a0a0a] text-white pt-20">
      {/* Header */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-950/10 to-transparent" />
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
            className="text-red-500 text-sm font-bold tracking-[0.3em] uppercase mb-4">
            What We Offer
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl font-black leading-none mb-6"
            style={{ fontFamily: "'Barlow Condensed', Impact, sans-serif" }}
          >
            PROGRAMS &<br /><span className="text-red-500">SERVICES</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-400 max-w-2xl leading-relaxed">
            Targeted programs designed for measurable improvements. Each includes ongoing coach support and periodic reassessments.
          </motion.p>
        </div>
      </section>

      {/* Programs grid */}
      <section className="pb-20 max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-5">
          {PROGRAMS.map((p, i) => <ProgramCard key={p.id} p={p} index={i} />)}
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-20 bg-[#0d0d0d] border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-12">
            <p className="text-red-500 text-sm font-bold tracking-[0.3em] uppercase mb-3">Enhance Your Plan</p>
            <h2 className="text-4xl font-black">PREMIUM ADD-ONS</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5">
            {ADDONS.map((a, i) => (
              <motion.div
                key={a.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={i}
                className="flex gap-4 bg-[#111] border border-white/5 rounded-xl p-6 hover:border-red-500/20 transition-all"
              >
                <div className="w-1 bg-red-600 rounded-full shrink-0" />
                <div>
                  <h4 className="font-bold mb-1.5">{a.title}</h4>
                  <p className="text-gray-500 text-sm">{a.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 max-w-6xl mx-auto px-6 text-center">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <h2 className="text-3xl font-black mb-4">NOT SURE WHERE TO START?</h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">
            Book a free assessment and one of our coaches will recommend an individualized plan built around your goals.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-10 py-4 rounded font-black tracking-wide transition-all hover:shadow-[0_0_30px_rgba(220,38,38,0.4)]"
          >
            BOOK FREE ASSESSMENT <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}

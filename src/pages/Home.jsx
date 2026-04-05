import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Users, Trophy, Clock, ChevronDown } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" } }),
};

const stats = [
  { value: "500+", label: "Active Members" },
  { value: "10+", label: "Years Experience" },
  { value: "15+", label: "Expert Coaches" },
  { value: "98%", label: "Satisfaction Rate" },
];

const offerings = [
  {
    icon: "💪",
    title: "Strength & Hypertrophy",
    desc: "Progressive, periodized plans for muscle growth and functional strength — from beginner to athlete.",
  },
  {
    icon: "🔥",
    title: "Fat Loss & Recomposition",
    desc: "Sustainable fat reduction with calibrated cardio, resistance training and nutrition.",
  },
  {
    icon: "⚡",
    title: "HIIT & Conditioning",
    desc: "High-intensity intervals for cardiovascular fitness and metabolic conditioning.",
  },
  {
    icon: "🧘",
    title: "Yoga & Mobility",
    desc: "Mobility flows, breath work and restorative yoga for recovery and range of motion.",
  },
  {
    icon: "🥗",
    title: "Nutrition Coaching",
    desc: "Custom meal plans, macro coaching and accountability calls with our nutritionist.",
  },
  {
    icon: "✨",
    title: "Beauty & Recovery",
    desc: "Infrared therapy, massage and aesthetic wellness services to support your goals.",
  },
];

const testimonials = [
  {
    quote: "I gained confidence and 12kg of muscle in a year — coaches kept me consistent and injury free.",
    name: "Priya R.",
    role: "Member since 2022",
  },
  {
    quote: "The recovery tools and mobility classes changed how I feel daily — less pain, more energy.",
    name: "Amit S.",
    role: "Member since 2021",
  },
  {
    quote: "Personalized nutrition + training was the missing link. I dropped fat and kept my strength.",
    name: "Sara L.",
    role: "Member since 2023",
  },
];

export default function Home() {
  return (
    <main className="bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* BG image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=80')",
          }}
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-[#0a0a0a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-red-950/30 to-transparent" />

        {/* Animated grid lines */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "linear-gradient(rgba(220,38,38,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(220,38,38,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 rounded-full px-4 py-1.5 text-red-300 text-xs font-bold tracking-[0.2em] uppercase mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
            Butwal's Premier Fitness & Beauty Center
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-8xl font-black leading-none tracking-tight mb-6"
            style={{ fontFamily: "'Barlow Condensed', Impact, sans-serif" }}
          >
            FORGE YOUR
            <br />
            <span className="text-red-500">BEST SELF</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Expert coaching, evidence-based programs, and a welcoming environment — so you reach lasting results, sustainably and safely.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link
              to="/programs"
              className="group flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded font-bold tracking-wide transition-all hover:shadow-[0_0_30px_rgba(220,38,38,0.6)]"
            >
              EXPLORE PROGRAMS
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="flex items-center gap-2 border border-white/20 hover:border-white/50 text-white px-8 py-4 rounded font-bold tracking-wide transition-all hover:bg-white/5"
            >
              FREE CONSULTATION
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-500"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ChevronDown size={18} />
          </motion.div>
        </motion.div>
      </section>

      {/* STATS */}
      <section className="border-y border-white/5 bg-[#0d0d0d]">
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={i}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-black text-red-500 mb-1">{s.value}</div>
              <div className="text-gray-500 text-sm tracking-wide uppercase">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-16">
          <p className="text-red-500 text-sm font-bold tracking-[0.3em] uppercase mb-3">Why Choose Us</p>
          <h2 className="text-4xl md:text-5xl font-black leading-tight max-w-xl">
            NOT JUST A GYM —<br />
            <span className="text-gray-500">A TRANSFORMATION HUB</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-px bg-white/5 rounded-xl overflow-hidden border border-white/5">
          {[
            { icon: <Users size={28} />, title: "Personalized Coaching", desc: "Every program starts with an assessment. We deliver individualized training tailored to your goals, injuries and lifestyle." },
            { icon: <Trophy size={28} />, title: "Modern Facilities", desc: "State-of-the-art equipment, clean functional zones, dedicated stretching studio and private consultation rooms." },
            { icon: <Clock size={28} />, title: "Holistic Wellness", desc: "Fitness is more than exercise. Recovery modalities, stress management, and beauty-wellness services in one space." },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={i}
              className="bg-[#0d0d0d] p-8 hover:bg-[#111] transition-colors group"
            >
              <div className="text-red-500 mb-4 group-hover:scale-110 transition-transform w-fit">{item.icon}</div>
              <h3 className="text-lg font-bold mb-3">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* OFFERINGS */}
      <section className="py-24 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-16">
            <p className="text-red-500 text-sm font-bold tracking-[0.3em] uppercase mb-3">What We Offer</p>
            <h2 className="text-4xl md:text-5xl font-black">CORE PROGRAMS</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {offerings.map((o, i) => (
              <motion.div
                key={o.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={i * 0.5}
                whileHover={{ y: -4 }}
                className="bg-[#111] border border-white/5 rounded-xl p-6 hover:border-red-500/30 transition-all group cursor-pointer"
              >
                <span className="text-3xl mb-4 block">{o.icon}</span>
                <h3 className="text-base font-bold mb-2 group-hover:text-red-400 transition-colors">{o.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{o.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 border border-red-500/50 text-red-400 hover:bg-red-600 hover:text-white hover:border-red-600 px-8 py-3 rounded font-bold tracking-wide transition-all"
            >
              VIEW ALL PROGRAMS & PRICING <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-16">
          <p className="text-red-500 text-sm font-bold tracking-[0.3em] uppercase mb-3">Member Stories</p>
          <h2 className="text-4xl md:text-5xl font-black">REAL RESULTS</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={i}
              className="bg-[#0d0d0d] border border-white/5 rounded-xl p-8 relative hover:border-red-500/20 transition-all"
            >
              <div className="text-red-500/30 text-6xl font-black absolute top-4 right-6 leading-none select-none">"</div>
              <p className="text-gray-300 text-sm leading-relaxed mb-6 relative z-10">"{t.quote}"</p>
              <footer>
                <p className="text-white font-bold text-sm">{t.name}</p>
                <p className="text-gray-600 text-xs">{t.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-red-600" />
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "linear-gradient(45deg, #000 25%, transparent 25%), linear-gradient(-45deg, #000 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #000 75%), linear-gradient(-45deg, transparent 75%, #000 75%)",
            backgroundSize: "20px 20px",
          }}
        />
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="relative z-10 text-center px-6"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-4 text-white">START YOUR JOURNEY TODAY</h2>
          <p className="text-red-100 mb-8 max-w-xl mx-auto">Book a free 30-minute assessment and meet a coach who will design your personalized transformation plan.</p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-black text-white hover:bg-gray-900 px-10 py-4 rounded font-black tracking-wide text-lg transition-all"
          >
            BOOK FREE ASSESSMENT <ArrowRight size={20} />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}

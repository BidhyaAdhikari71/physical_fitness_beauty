import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Shield, Zap, Heart, Star } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" } }),
};

const values = [
  { icon: <Shield size={22} />, title: "Safety First", desc: "We prioritize safe progressions and coach oversight to prevent injuries at every stage." },
  { icon: <Zap size={22} />, title: "Evidence-Based", desc: "Every program is built on proven, peer-reviewed science — not trends or guesswork." },
  { icon: <Heart size={22} />, title: "Client-Centered", desc: "Your goals drive everything. We listen, adapt, and support you through every milestone." },
  { icon: <Star size={22} />, title: "Results & Respect", desc: "We pursue measurable results while treating every member with dignity and compassion." },
];

export default function About() {
  return (
    <main className="bg-[#0a0a0a] text-white pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-950/20 to-transparent" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/5 rounded-full blur-3xl" />
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="text-red-500 text-sm font-bold tracking-[0.3em] uppercase mb-4"
          >
            Our Story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl font-black leading-none mb-8"
            style={{ fontFamily: "'Barlow Condensed', Impact, sans-serif" }}
          >
            WHERE STRENGTH
            <br />
            <span className="text-red-500">MEETS BEAUTY</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-400 text-lg max-w-2xl leading-relaxed"
          >
            Established with the belief that true transformation blends strength, health and confidence —
            Physical Fitness & Beauty provides a science-backed approach to training and wellness in the heart of Pokhara.
          </motion.p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-[#0d0d0d] border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <p className="text-red-500 text-sm font-bold tracking-[0.3em] uppercase mb-4">Our Mission</p>
            <h2 className="text-3xl md:text-4xl font-black mb-6 leading-tight">
              MORE THAN EXERCISE.<br />
              <span className="text-gray-500">A LIFESTYLE SHIFT.</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              To empower people to live healthier, stronger lives by delivering world-class coaching,
              safe progressive programming and compassionate, individualized care.
            </p>
            <p className="text-gray-400 leading-relaxed">
              We measure success not by the scale, but by improved function, confidence and sustainable habits
              that last a lifetime.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={1}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80"
                alt="Training"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-red-600 rounded-xl p-5 shadow-2xl">
              <p className="text-3xl font-black">10+</p>
              <p className="text-red-200 text-xs font-bold tracking-wide uppercase">Years of Excellence</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Approach */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-12">
          <p className="text-red-500 text-sm font-bold tracking-[0.3em] uppercase mb-3">How We Work</p>
          <h2 className="text-4xl font-black">OUR APPROACH</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {[
            { num: "01", title: "Assessment First", desc: "Every plan begins with a movement and health assessment so programming is tailored precisely to you." },
            { num: "02", title: "Evidence-Based Programming", desc: "We use proven progressions for strength, hypertrophy and conditioning — backed by sports science." },
            { num: "03", title: "Holistic Care", desc: "Training, nutrition guidance, recovery modalities and beauty-wellness offerings to support total wellbeing." },
            { num: "04", title: "Community-Driven", desc: "A supportive environment with group classes, workshops and member events to keep you motivated." },
          ].map((item, i) => (
            <motion.div
              key={item.num}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={i * 0.5}
              className="flex gap-6 bg-[#0d0d0d] border border-white/5 rounded-xl p-6 hover:border-red-500/20 transition-all"
            >
              <span className="text-4xl font-black text-red-500/30 leading-none shrink-0">{item.num}</span>
              <div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#0d0d0d] border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-12">
            <p className="text-red-500 text-sm font-bold tracking-[0.3em] uppercase mb-3">What Drives Us</p>
            <h2 className="text-4xl font-black">OUR VALUES</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={i}
                className="bg-[#111] border border-white/5 rounded-xl p-6 hover:border-red-500/20 transition-all group"
              >
                <div className="text-red-500 mb-4 group-hover:scale-110 transition-transform w-fit">{v.icon}</div>
                <h3 className="font-bold mb-2 text-sm">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Info strip */}
      <section className="py-16 max-w-6xl mx-auto px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="bg-[#0d0d0d] border border-white/5 rounded-2xl p-8 flex flex-wrap gap-8 justify-between items-center"
        >
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Location</p>
            <p className="text-white font-semibold">Bina Complex, 3rd Floor, Shankarnagar Chowk, Pokhara</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Hours</p>
            <p className="text-white font-semibold">Sun–Fri: 5:00 AM – 10:00 PM</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Contact</p>
            <p className="text-white font-semibold">980-3511445</p>
          </div>
          <Link
            to="/contact"
            className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-6 py-3 rounded font-bold tracking-wide transition-all"
          >
            GET IN TOUCH <ArrowRight size={16} />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}

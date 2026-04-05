import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" } }),
};

import PratikImage from "../assets/pratik_coach.jpg";
import SurajImage from "../assets/suraj_coach.jpg";

const TRAINERS = [
  {
    name: "Suraj Thapa",
    title: "Head Strength Coach",
    certs: ["SSI Certified 2019", "HENSELMAN'S PT Course 2021", "PHILDARU Mentorship 2022"],
    bio: "Suraj has 10+ years coaching experience with athletes and everyday clients. He designs progressive strength cycles that prioritize technique, longevity and measurable progression.",
    img: SurajImage,
    specialties: ["Strength", "Powerlifting", "Rehab-aware programming"],
  },
  {
    name: "Manoj Thapa",
    title: "Strength & Mobility Lead",
    certs: ["Certified Strength & Conditioning Specialist (CSCS)"],
    bio: "Manoj blends strength, breath work and mobility to help clients reduce pain and unlock better movement. His classes are accessible yet deeply restorative.",
    img: "https://images.unsplash.com/photo-1594737625785-c73b0f83f35f?auto=format&fit=crop&w=400&q=80",
    specialties: ["Mobility", "Yoga", "Breathwork"],
  },
  {
    name: "Pratik Pantha",
    title: "Cardio & Conditioning Coach",
    certs: ["NASM Performance Enhancement"],
    bio: "Pratik programs sport-specific conditioning and HIIT sessions that improve endurance without sacrificing recovery. He emphasizes heart-rate education and smart progression.",
    img: PratikImage,
    specialties: ["HIIT", "Endurance", "Sport Conditioning"],
  },
];

function TrainerCard({ t, index }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      custom={index}
      className="bg-[#0d0d0d] border border-white/5 rounded-2xl overflow-hidden hover:border-red-500/20 transition-all group h-full flex flex-col"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={t.img}
          alt={t.name}
          className="w-full h-full object-contain transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-4 left-4">
          <p className="text-xs font-bold tracking-[0.2em] text-red-400 uppercase mb-0.5">{t.title}</p>
          <h3 className="text-xl font-black text-white">{t.name}</h3>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <p className="text-gray-400 text-sm leading-relaxed mb-5">{t.bio}</p>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {t.specialties.map((s) => (
            <span key={s} className="text-xs border border-white/10 text-gray-400 px-2.5 py-1 rounded-full">
              {s}
            </span>
          ))}
        </div>

        <div className="border-t border-white/5 pt-4">
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-2">Certifications</p>
          {t.certs.map((c) => (
            <p key={c} className="text-xs text-gray-500 mb-0.5">• {c}</p>
          ))}
        </div>

        <div className="flex gap-3 mt-auto">
          <button className="flex-1 py-2.5 bg-red-600 hover:bg-red-500 text-white rounded font-bold text-sm tracking-wide transition-all">
            BOOK SESSION
          </button>
          <button className="px-4 py-2.5 border border-white/10 hover:border-white/30 text-gray-400 hover:text-white rounded font-semibold text-sm transition-all">
            Schedule
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Trainers() {
  return (
    <main className="bg-[#0a0a0a] text-white pt-20">
      {/* Header */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-950/10 to-transparent" />
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-red-500 text-sm font-bold tracking-[0.3em] uppercase mb-4">
            The Team
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl font-black leading-none mb-6"
            style={{ fontFamily: "'Barlow Condensed', Impact, sans-serif" }}
          >
            MEET YOUR<br /><span className="text-red-500">COACHES</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="text-gray-400 max-w-2xl leading-relaxed">
            Certified professionals with diverse backgrounds — trained to help you progress safely and efficiently.
          </motion.p>
        </div>
      </section>

      {/* Trainers */}
      <section className="pb-20 max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-6">
          {TRAINERS.map((t, i) => <TrainerCard key={t.name} t={t} index={i} />)}
        </div>
      </section>

      {/* Join team */}
      <section className="py-16 bg-[#0d0d0d] border-t border-white/5">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-3xl mx-auto px-6 text-center"
        >
          <h2 className="text-3xl font-black mb-4">JOIN OUR COACHING TEAM</h2>
          <p className="text-gray-400 mb-6">
            We hire certified professionals who value continued education and client-first coaching. 
            Send your resume to <span className="text-red-400">physicalfnb@gmail.com</span>
          </p>
          <a
            href="mailto:physicalfnb@gmail.com"
            className="inline-flex items-center gap-2 border border-red-500/40 text-red-400 hover:bg-red-600 hover:text-white hover:border-red-600 px-8 py-3 rounded font-bold tracking-wide transition-all"
          >
            APPLY NOW
          </a>
        </motion.div>
      </section>
    </main>
  );
}

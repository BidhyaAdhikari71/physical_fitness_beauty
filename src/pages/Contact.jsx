import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" } }),
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStatus("submitted");
      setForm({ name: "", email: "", phone: "", message: "" });
      setTimeout(() => setStatus(null), 6000);
    }, 1200);
  }

  const inputClass =
    "w-full bg-[#111] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-red-500/60 focus:bg-[#151515] transition-all text-sm";

  return (
    <main className="bg-[#0a0a0a] text-white pt-20">
      {/* Header */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-950/10 to-transparent" />
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-red-500 text-sm font-bold tracking-[0.3em] uppercase mb-4">
            Let's Connect
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl font-black leading-none mb-6"
            style={{ fontFamily: "'Barlow Condensed', Impact, sans-serif" }}
          >
            CONTACT &<br /><span className="text-red-500">BOOKINGS</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="text-gray-400 max-w-2xl leading-relaxed">
            Have a question or want to book a free consultation? Fill out the form below or reach us directly.
          </motion.p>
        </div>
      </section>

      <section className="pb-20 max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-5 gap-8">
          {/* Form */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="md:col-span-3"
          >
            <div className="bg-[#0d0d0d] border border-white/5 rounded-2xl p-8">
              <h2 className="text-xl font-black mb-6">SEND A MESSAGE</h2>

              {status === "submitted" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <CheckCircle size={56} className="text-red-500 mb-4" />
                  <h3 className="text-2xl font-black mb-2">MESSAGE SENT!</h3>
                  <p className="text-gray-400">We'll be in touch within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-gray-500 uppercase tracking-widest mb-2">Full Name *</label>
                      <input
                        required
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 uppercase tracking-widest mb-2">Email *</label>
                      <input
                        required
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-gray-500 uppercase tracking-widest mb-2">Phone (optional)</label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="+977 98X XXXXXXX"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-gray-500 uppercase tracking-widest mb-2">Message *</label>
                    <textarea
                      name="message"
                      required
                      value={form.message}
                      onChange={handleChange}
                      rows="5"
                      className={inputClass}
                      placeholder="Tell us about your goals or ask a question..."
                    />
                  </div>

                  <div className="flex items-center gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex items-center gap-2 bg-red-600 hover:bg-red-500 disabled:bg-red-600/50 text-white px-8 py-3 rounded font-black tracking-wide transition-all"
                    >
                      {loading ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                            className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                          />
                          SENDING...
                        </>
                      ) : (
                        <>
                          <Send size={16} /> SEND MESSAGE
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      className="px-4 py-3 border border-white/10 hover:border-white/30 text-gray-500 hover:text-white rounded font-semibold text-sm transition-all"
                      onClick={() => setForm({ name: "", email: "", phone: "", message: "" })}
                    >
                      Reset
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>

          {/* Info sidebar */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={1}
            className="md:col-span-2 space-y-5"
          >
            {/* Contact info card */}
            <div className="bg-[#0d0d0d] border border-white/5 rounded-2xl p-6">
              <h3 className="font-black text-sm tracking-widest uppercase mb-5 text-gray-400">Contact Info</h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <div className="w-8 h-8 bg-red-600/10 rounded flex items-center justify-center shrink-0">
                    <MapPin size={15} className="text-red-500" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-0.5">Location</p>
                    <p className="text-sm text-white">Bina Complex, 3rd Floor<br />Shankarnagar Chowk, Pokhara</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="w-8 h-8 bg-red-600/10 rounded flex items-center justify-center shrink-0">
                    <Phone size={15} className="text-red-500" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-0.5">Phone</p>
                    <a href="tel:9803511445" className="text-sm text-white hover:text-red-400 transition-colors">980-3511445</a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="w-8 h-8 bg-red-600/10 rounded flex items-center justify-center shrink-0">
                    <Mail size={15} className="text-red-500" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-0.5">Email</p>
                    <a href="mailto:adhikaribidhya963@gmail.com" className="text-sm text-white hover:text-red-400 transition-colors">physicalfnb@gmail.com</a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="w-8 h-8 bg-red-600/10 rounded flex items-center justify-center shrink-0">
                    <Clock size={15} className="text-red-500" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-0.5">Hours</p>
                    <p className="text-sm text-white">Sun–Fri: 5:00 AM – 10:00 PM</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* How to find us */}
            <div className="bg-[#0d0d0d] border border-white/5 rounded-2xl p-6">
              <h3 className="font-black text-sm tracking-widest uppercase mb-3 text-gray-400">How to Find Us</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Located at Shankarnagar Chowk. Coming from Chauda — find us on the right-hand side of the chowk, 3rd floor of Bina Complex.
              </p>
            </div>

            {/* FAQ */}
            <div className="bg-[#0d0d0d] border border-white/5 rounded-2xl p-6">
              <h3 className="font-black text-sm tracking-widest uppercase mb-4 text-gray-400">FAQ</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-bold mb-1">Do you offer trial sessions?</p>
                  <p className="text-gray-500 text-xs leading-relaxed">Yes — book a free 30-minute assessment to meet a coach and see the gym.</p>
                </div>
                <div className="border-t border-white/5 pt-4">
                  <p className="text-sm font-bold mb-1">Are memberships month-to-month?</p>
                  <p className="text-gray-500 text-xs leading-relaxed">We offer flexible month-to-month or discounted 6/12 month plans.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

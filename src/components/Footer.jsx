import React from "react";
import { Link } from "react-router-dom";
import { Dumbbell, Phone, Mail, MapPin, Instagram, Facebook, Youtube } from "lucide-react";

export default function Footer() {

const SOCIALS = [
  { icon: Instagram, link: "https://www.instagram.com/physicalfitnessandbeauty/" },
  { icon: Facebook, link: "https://www.facebook.com/PHYSICALFNB/" },
  { icon: Youtube, link: "https://youtube.com/yourchannel" },
];

  return (
    <footer className="bg-[#080808] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 bg-red-600 rounded flex items-center justify-center">
              <Dumbbell size={20} className="text-white" />
            </div>
            <span className="text-white font-black text-base leading-none">
              PHYSICAL<br/>
              <span className="text-red-500 text-[10px] tracking-[0.25em] font-bold">FITNESS & BEAUTY</span>
            </span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed">
            Transforming bodies, building confidence. Science-backed coaching in Pokhara's premier wellness facility.
          </p>
          <div className="flex gap-3 mt-5">
  {SOCIALS.map((item, i) => {
    const Icon = item.icon;
    return (
      <a
        key={i}
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        className="w-9 h-9 border border-white/10 rounded flex items-center justify-center text-gray-500 hover:text-red-400 hover:border-red-400/40 transition-colors"
      >
        <Icon size={16} />
      </a>
    );
  })}
</div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-white font-bold text-sm tracking-widest mb-5 uppercase">Navigate</h4>
          <ul className="space-y-3">
            {["Home", "About", "Programs", "Trainers", "Gallery", "Contact"].map((item) => (
              <li key={item}>
                <Link
                  to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                  className="text-gray-500 hover:text-red-400 text-sm transition-colors"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Programs */}
        <div>
          <h4 className="text-white font-bold text-sm tracking-widest mb-5 uppercase">Programs</h4>
          <ul className="space-y-3 text-gray-500 text-sm">
            {["Strength & Hypertrophy", "Fat Loss", "HIIT & Conditioning", "Yoga & Mobility", "Personal Training", "Nutrition Coaching"].map((p) => (
              <li key={p} className="hover:text-red-400 transition-colors cursor-pointer">{p}</li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-bold text-sm tracking-widest mb-5 uppercase">Find Us</h4>
          <ul className="space-y-4">
            <li className="flex gap-3 text-sm text-gray-500">
              <MapPin size={16} className="text-red-500 mt-0.5 shrink-0" />
              Bina Complex, 3rd Floor, Shankarnagar Chowk, Pokhara
            </li>
            <li className="flex gap-3 text-sm text-gray-500">
              <Phone size={16} className="text-red-500 shrink-0" />
              980-3511445
            </li>
            <li className="flex gap-3 text-sm text-gray-500">
              <Mail size={16} className="text-red-500 shrink-0" />
              physicalfnb@gmail.com
            </li>
          </ul>
          <div className="mt-5 p-3 bg-white/3 rounded border border-white/5">
            <p className="text-xs text-gray-500 font-semibold tracking-wide uppercase mb-1">Hours</p>
            <p className="text-sm text-white">Sun – Fri: 5:00 AM – 10:00 PM</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 py-5 text-center">
        <p className="text-gray-600 text-xs tracking-wide">
          © {new Date().getFullYear()} Physical Fitness & Beauty. All rights reserved | Designed & Developed by Bidhya Adh
        </p>
      </div>
    </footer>
  );
}

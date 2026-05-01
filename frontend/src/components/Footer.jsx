import React from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, GraduationCap } from "lucide-react";
import { profile } from "../mock";

export default function Footer() {
  return (
    <footer className="mt-24 bg-[hsl(var(--navy))] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Identity */}
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-sm bg-white shadow-[0_4px_18px_rgba(255,255,255,0.10)] overflow-hidden">
              <img
                src={profile.logoImage}
                alt={`${profile.name} logo`}
                className="w-10 h-10 object-contain"
              />
            </span>
            <div className="leading-tight">
              <div className="text-[15px] font-semibold">{profile.name}</div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-white/60 mono">
                {profile.title}
              </div>
            </div>
          </div>
          <p className="mt-6 font-display italic text-xl text-white/90 max-w-md leading-snug">
            {profile.tagline}
          </p>
        </div>

        {/* Navigate */}
        <div className="md:col-span-3">
          <div className="text-[11px] uppercase tracking-[0.22em] text-white/50 mono mb-4">
            Navigate
          </div>
          <ul className="space-y-2.5 text-[14.5px]">
            <li><Link className="text-white/85 hover:text-white transition-colors" to="/">Home</Link></li>
            <li><Link className="text-white/85 hover:text-white transition-colors" to="/about">About</Link></li>
            <li><Link className="text-white/85 hover:text-white transition-colors" to="/projects">Projects</Link></li>
            <li><Link className="text-white/85 hover:text-white transition-colors" to="/resume">Resume</Link></li>
          </ul>
        </div>

        {/* Affiliation + Contact */}
        <div className="md:col-span-4">
          <div className="text-[11px] uppercase tracking-[0.22em] text-white/50 mono mb-4">
            Affiliation
          </div>
          <div className="flex items-start gap-3">
            <GraduationCap size={18} className="text-white/70 mt-0.5 flex-shrink-0" />
            <div className="text-[14.5px] leading-relaxed">
              <div className="font-medium text-white">{profile.school}</div>
              <div className="text-white/75">{profile.college}</div>
              <div className="text-white/60 mono text-[12px] mt-1 uppercase tracking-[0.14em]">
                {profile.classYear}
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2 text-[14px] text-white/85">
            <a
              className="flex items-center gap-2.5 hover:text-white transition-colors"
              href={`mailto:${profile.email}`}
            >
              <Mail size={15} className="text-white/70" /> {profile.email}
            </a>
            <div className="flex items-center gap-2.5 text-white/70">
              <MapPin size={15} /> {profile.location}
            </div>
          </div>
        </div>
      </div>

      {/* Baseline bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="text-[12px] text-white/60 mono tracking-wide">
            © {new Date().getFullYear()} {profile.name} · {profile.school} · {profile.college} · {profile.classYear}
          </div>
          <div className="text-[12px] text-white/50 mono italic">
            Built with care, calibrated to spec.
          </div>
        </div>
      </div>
    </footer>
  );
}

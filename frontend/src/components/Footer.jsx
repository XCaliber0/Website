import React from "react";
import { Link } from "react-router-dom";
import { profile } from "../mock";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-[hsl(var(--navy))] text-white text-[13px] font-semibold tracking-wider mono">
              {profile.initials}
            </span>
            <div className="leading-tight">
              <div className="text-[15px] font-semibold text-[hsl(var(--navy))]">{profile.name}</div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-slate-500 mono">
                {profile.title}
              </div>
            </div>
          </div>
          <p className="mt-5 text-[14.5px] leading-relaxed text-slate-600 max-w-md">
            {profile.tagline}
          </p>
        </div>

        <div className="md:col-span-3">
          <div className="text-[11px] uppercase tracking-[0.18em] text-slate-500 mono mb-4">
            Navigate
          </div>
          <ul className="space-y-2 text-[14.5px]">
            <li><Link className="text-slate-700 hover:text-[hsl(var(--navy))]" to="/">Home</Link></li>
            <li><Link className="text-slate-700 hover:text-[hsl(var(--navy))]" to="/about">About</Link></li>
            <li><Link className="text-slate-700 hover:text-[hsl(var(--navy))]" to="/projects">Projects</Link></li>
            <li><Link className="text-slate-700 hover:text-[hsl(var(--navy))]" to="/resume">Resume</Link></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <div className="text-[11px] uppercase tracking-[0.18em] text-slate-500 mono mb-4">
            Contact
          </div>
          <ul className="space-y-2 text-[14.5px] text-slate-700">
            <li><a className="hover:text-[hsl(var(--navy))]" href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li className="text-slate-500">{profile.location}</li>
          </ul>
          <div className="mt-5 flex gap-5">
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="text-[13px] text-slate-600 hover:text-[hsl(var(--navy))] underline-offset-4 hover:underline"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-[12px] text-slate-500 mono">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </div>
          <div className="text-[12px] text-slate-400 mono">
            Built with care, calibrated to spec.
          </div>
        </div>
      </div>
    </footer>
  );
}

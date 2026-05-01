import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { profile } from "../mock";

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden min-h-[calc(100vh-4rem)] flex items-center">
        {/* Subtle blueprint grid */}
        <div className="absolute inset-0 bg-blueprint opacity-60 pointer-events-none" aria-hidden />

        {/* UConn Husky — large decorative image on the right, partially off-screen */}
        <div
          className="absolute inset-y-0 right-0 pointer-events-none select-none hidden md:flex items-center justify-end"
          aria-hidden
        >
          <img
            src={profile.huskyLogo}
            alt=""
            className="h-auto w-[70vw] max-w-[900px] translate-x-[40%] opacity-30 object-contain"
            draggable="false"
          />
        </div>

        {/* Soft fade at the bottom so the blueprint dissolves into the page */}
        <div
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-white pointer-events-none"
          aria-hidden
        />

        <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <div className="max-w-3xl fade-up">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-[hsl(var(--navy))]" />
              <span className="text-[11px] uppercase tracking-[0.22em] text-[hsl(var(--navy))] mono">
                Portfolio · {new Date().getFullYear()}
              </span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-[hsl(var(--navy))] leading-[1.02]">
              {profile.name}.
              <br />
              <span className="text-slate-500">{profile.title}.</span>
            </h1>
            <p className="mt-8 font-display italic text-2xl sm:text-3xl text-[hsl(var(--navy))] leading-snug max-w-2xl">
              {profile.tagline}
            </p>
            <p className="mt-6 text-[15.5px] text-slate-600 leading-relaxed max-w-2xl">
              {profile.summary}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 bg-[hsl(var(--navy))] text-white text-[14px] font-medium px-5 py-3 rounded-sm hover:bg-[hsl(var(--navy-deep))] transition-colors"
              >
                View Projects <ArrowUpRight size={16} />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-[hsl(var(--navy))] px-5 py-3 rounded-sm border border-slate-300 hover:border-[hsl(var(--navy))] transition-colors"
              >
                About me <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

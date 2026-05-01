import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Compass, Cpu, Wrench, Gauge } from "lucide-react";
import { profile, projects, values } from "../mock";

const quickStats = [
  { icon: Compass, label: "Years building hardware", value: "5+" },
  { icon: Cpu, label: "Disciplines", value: "Mech · Mfg · Mechatronics" },
  { icon: Wrench, label: "Released drawings", value: "120+" },
  { icon: Gauge, label: "Programs shipped", value: "6" },
];

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-blueprint opacity-60 pointer-events-none" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-white pointer-events-none" aria-hidden />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-24 lg:pt-28 lg:pb-32">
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
            <p className="mt-8 text-lg sm:text-xl text-slate-700 leading-relaxed max-w-2xl">
              {profile.tagline}
            </p>
            <p className="mt-4 text-[15px] text-slate-500 leading-relaxed max-w-2xl">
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

      {/* STATS STRIP */}
      <section className="border-y border-slate-200 bg-slate-50/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-4">
          {quickStats.map(({ icon: Icon, label, value }, i) => (
            <div
              key={label}
              className={`py-8 lg:py-10 px-2 ${
                i !== 0 ? "lg:border-l border-slate-200" : ""
              } ${i % 2 === 1 ? "border-l border-slate-200 lg:border-l" : ""}`}
            >
              <Icon size={18} className="text-[hsl(var(--navy))]" />
              <div className="mt-3 text-2xl lg:text-3xl font-display text-[hsl(var(--navy))]">{value}</div>
              <div className="mt-1 text-[12px] uppercase tracking-[0.16em] text-slate-500 mono">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
        <div className="flex items-end justify-between gap-6 mb-14">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-slate-500 mono mb-3">
              — Selected work
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-[hsl(var(--navy))]">
              Engineering, end to end.
            </h2>
          </div>
          <Link
            to="/projects"
            className="hidden sm:inline-flex items-center gap-2 text-[14px] text-[hsl(var(--navy))] hover:underline underline-offset-4"
          >
            All projects <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projects.slice(0, 4).map((p, idx) => (
            <Link
              key={p.slug}
              to={`/projects/${p.slug}`}
              className="project-card group block bg-white border border-slate-200 hover:border-[hsl(var(--navy))] transition-colors rounded-sm overflow-hidden"
            >
              <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={p.cover}
                  alt={p.name}
                  className="project-image w-full h-full object-cover"
                  loading={idx > 1 ? "lazy" : "eager"}
                />
              </div>
              <div className="p-6 lg:p-7">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-[11px] uppercase tracking-[0.18em] text-slate-500 mono">
                    {String(idx + 1).padStart(2, "0")} · {p.tags.join(" / ")}
                  </div>
                  <ArrowUpRight size={16} className="project-arrow text-[hsl(var(--navy))]" />
                </div>
                <div className="mt-3 text-xl font-display text-[hsl(var(--navy))]">{p.name}</div>
                <div className="text-[15px] text-slate-700 mt-1">{p.subtitle}</div>
                <p className="mt-3 text-[14px] text-slate-500 leading-relaxed line-clamp-2">{p.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-[hsl(var(--navy))] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
          <div className="max-w-2xl">
            <div className="text-[11px] uppercase tracking-[0.22em] text-white/60 mono mb-3">
              — What I value
            </div>
            <h2 className="font-display text-3xl sm:text-4xl">
              Principles that hold up under load.
            </h2>
          </div>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {values.map((v, i) => (
              <div key={v.title} className="border-t border-white/15 pt-6">
                <div className="flex items-baseline gap-4">
                  <span className="text-[12px] mono text-white/50">0{i + 1}</span>
                  <h3 className="text-lg font-medium">{v.title}</h3>
                </div>
                <p className="mt-3 text-[14.5px] leading-relaxed text-white/70">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
        <div className="border border-slate-200 rounded-sm p-10 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <h3 className="font-display text-3xl text-[hsl(var(--navy))]">Have a hard problem in mind?</h3>
            <p className="mt-3 text-[15px] text-slate-600 max-w-xl">
              I'm always happy to talk through mechanical design, manufacturability, or test-rig work. Reach out and we'll get into the details.
            </p>
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 bg-[hsl(var(--navy))] text-white text-[14px] font-medium px-5 py-3 rounded-sm hover:bg-[hsl(var(--navy-deep))] transition-colors"
          >
            Get in touch <ArrowUpRight size={16} />
          </a>
        </div>
      </section>
    </div>
  );
}

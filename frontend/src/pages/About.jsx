import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { profile, values, skills } from "../mock";

export default function About() {
  return (
    <div>
      {/* Header band */}
      <section className="border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <div className="text-[11px] uppercase tracking-[0.22em] text-slate-500 mono mb-4">
              — About
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[hsl(var(--navy))] leading-[1.05]">
              Introduction.
            </h1>
          </div>
          <div className="lg:col-span-5">
            <div className="mb-8 relative">
              <img
                src={profile.headshot}
                alt={`${profile.name} headshot`}
                className="w-full max-w-[420px] aspect-[4/5] object-cover rounded-sm shadow-[0_12px_40px_rgba(15,36,63,0.12)]"
              />
              <div className="absolute -bottom-3 -right-3 hidden sm:block bg-white border border-slate-200 px-3.5 py-2.5 rounded-sm shadow-sm">
                <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500 mono">Hello, I'm</div>
                <div className="text-[13.5px] text-[hsl(var(--navy))] font-medium">{profile.name}</div>
              </div>
            </div>
            <p className="text-[15.5px] text-slate-600 leading-relaxed">
              I'm a second-year Mechanical Engineering undergraduate at the University of
              Connecticut. I have strong interests in applied physics, materials science, and
              aeronautics, which I've explored and practiced independently and through various
              clubs and programs. Outside the classroom, I do martial arts, play board games,
              mentor kids in STEM, and build with LEGOs. My goal is to pursue a career where I
              can use my passion to build — creating innovative and impactful new
              technologies and systems.
            </p>
          </div>
        </div>
      </section>

      {/* Image + quick facts */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6">
            <img
              src={profile.workspaceImage}
              alt="Engineer working on technical drawings"
              className="w-full h-[520px] object-cover rounded-sm"
            />
          </div>
          <div className="lg:col-span-6">
            <div className="text-[11px] uppercase tracking-[0.22em] text-slate-500 mono mb-4">
              Quick facts
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8 border-t border-slate-200 pt-8">
              <Fact label="Based in" value="Hartford County, Connecticut" />
              <Fact label="Focus" value="Aerospace & Manufacturing" />
              <Fact label="Open to" value="Part-time & Internships" />
              <Fact label="School" value="UConn · Class of 2028" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
          <div className="flex items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-[11px] uppercase tracking-[0.22em] text-slate-500 mono mb-3">— Values</div>
              <h2 className="font-display text-3xl sm:text-4xl text-[hsl(var(--navy))]">How I work.</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {values.map((v, i) => (
              <div key={v.title} className="border-t border-slate-200 pt-6">
                <div className="flex items-baseline gap-4">
                  <span className="text-[12px] mono text-slate-400">0{i + 1}</span>
                  <h3 className="text-lg font-medium text-[hsl(var(--navy))]">{v.title}</h3>
                </div>
                <p className="mt-3 text-[14.5px] leading-relaxed text-slate-600">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="bg-slate-50/70 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
          <div className="text-[11px] uppercase tracking-[0.22em] text-slate-500 mono mb-3">— Toolbox</div>
          <h2 className="font-display text-3xl sm:text-4xl text-[hsl(var(--navy))] mb-12">Skills & tooling.</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            <SkillBlock title="CAD" items={skills.cad} />
            <SkillBlock title="Analysis" items={skills.analysis} />
            <SkillBlock title="Manufacturing" items={skills.manufacturing} />
            <SkillBlock title="Programming" items={skills.programming} />
            <SkillBlock title="Domains" items={skills.domains} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <h3 className="font-display text-2xl sm:text-3xl text-[hsl(var(--navy))] max-w-xl">
            Want the long version? Read the resume.
          </h3>
          <Link
            to="/resume"
            className="inline-flex items-center gap-2 bg-[hsl(var(--navy))] text-white text-[14px] font-medium px-5 py-3 rounded-sm hover:bg-[hsl(var(--navy-deep))] transition-colors"
          >
            View Resume <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}

function Fact({ label, value }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-[0.18em] text-slate-500 mono mb-1">{label}</div>
      <div className="text-[15px] text-[hsl(var(--navy))] font-medium">{value}</div>
    </div>
  );
}

function SkillBlock({ title, items }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-[0.18em] text-slate-500 mono mb-4">{title}</div>
      <ul className="space-y-2">
        {items.map((it) => (
          <li key={it} className="text-[15px] text-[hsl(var(--navy))] flex items-center gap-3">
            <span className="h-px w-4 bg-slate-300" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

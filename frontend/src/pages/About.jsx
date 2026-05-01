import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { profile, values, skills } from "../mock";

export default function About() {
  return (
    <div>
      {/* Header band */}
      <section className="border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7">
            <div className="text-[11px] uppercase tracking-[0.22em] text-slate-500 mono mb-4">
              — About
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[hsl(var(--navy))] leading-[1.05]">
              An engineer's first job is to be honest about the problem.
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15.5px] text-slate-600 leading-relaxed">
              I'm {profile.name}, a {profile.title.toLowerCase()} based in {profile.location}.
              I work across the boundary between mechanical design, controls, and manufacturing —
              the messy seams where most hardware programs actually live or die.
            </p>
          </div>
        </div>
      </section>

      {/* Bio + image */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative">
              <img
                src={profile.workspaceImage}
                alt="Engineer working on technical drawings"
                className="w-full h-[520px] object-cover rounded-sm"
              />
              <div className="absolute -bottom-4 -right-4 hidden md:block bg-white border border-slate-200 px-4 py-3 rounded-sm shadow-sm">
                <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500 mono">Currently</div>
                <div className="text-[13.5px] text-[hsl(var(--navy))] font-medium">Mech. Eng. II · Vector Robotics</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="text-[11px] uppercase tracking-[0.22em] text-slate-500 mono mb-4">My approach</div>
            <div className="space-y-5 text-[16px] leading-[1.75] text-slate-700">
              <p>
                I started building things on a workbench in my parents' garage — mostly badly, occasionally well.
                That tactile habit has stuck with me. I still believe most engineering questions are answered
                faster on a part you can hold than in a deck you can present.
              </p>
              <p>
                Today I work on robotics and precision mechanical systems. My favorite problems are the ones that
                live across disciplines: a bearing preload that becomes a controls problem, a sheet-metal tolerance
                that becomes a thermal one, a tooling decision that becomes a yield story six months later.
              </p>
              <p>
                Outside of work I run a small home machine shop, write the occasional teardown of consumer hardware,
                and spend more time than I should reading old NASA technical reports.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-y-6 gap-x-8 border-t border-slate-200 pt-8">
              <Fact label="Based in" value={profile.location} />
              <Fact label="Focus" value="Robotics · Precision" />
              <Fact label="Open to" value="Full-time · Consulting" />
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
      <div className="text-[14.5px] text-[hsl(var(--navy))] font-medium">{value}</div>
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

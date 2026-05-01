import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { projects } from "../mock";
import { profile } from "../mock";

export default function ProjectDetail() {
  const { slug } = useParams();
  const idx = projects.findIndex((p) => p.slug === slug);
  const project = projects[idx];

  if (!project) {
    return (
      <section className="max-w-3xl mx-auto px-6 lg:px-10 py-32 text-center">
        <div className="text-[11px] uppercase tracking-[0.22em] text-slate-500 mono mb-4">
          404
        </div>
        <h1 className="font-display text-4xl text-[hsl(var(--navy))]">Project not found.</h1>
        <p className="mt-3 text-slate-600">
          The project you're looking for doesn't exist (yet).
        </p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 mt-8 text-[14px] text-[hsl(var(--navy))] hover:underline underline-offset-4"
        >
          <ArrowLeft size={16} /> Back to projects
        </Link>
      </section>
    );
  }

  const next = projects[(idx + 1) % projects.length];
  const prev = projects[(idx - 1 + projects.length) % projects.length];

  return (
    <div>
      {/* Hero / cover */}
      <section className="relative">
        <div className="aspect-[21/9] w-full bg-slate-100 overflow-hidden">
          <img src={project.cover} alt={project.name} className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 -mt-20 relative">
          <div className="bg-white border border-slate-200 rounded-sm p-8 lg:p-12 max-w-4xl">
            <div className="flex items-center gap-3 mb-4">
              <Link to="/projects" className="text-[12px] mono uppercase tracking-[0.18em] text-slate-500 hover:text-[hsl(var(--navy))]">
                Projects
              </Link>
              <span className="text-slate-300">/</span>
              <span className="text-[12px] mono uppercase tracking-[0.18em] text-[hsl(var(--navy))]">
                {project.name}
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl text-[hsl(var(--navy))] leading-[1.05]">
              {project.subtitle}
            </h1>
            <p className="mt-4 text-[15.5px] text-slate-600 leading-relaxed max-w-3xl">
              {project.summary}
            </p>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-y-5 gap-x-6 border-t border-slate-200 pt-6">
              <Meta label="Role" value={project.role} />
              <Meta label="Timeline" value={project.timeline} />
              <Meta label="Team" value={project.team} />
              <Meta label="Tags" value={project.tags.join(" / ")} />
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="max-w-4xl mx-auto px-6 lg:px-10 py-20 space-y-16">
        <Block title="The Problem">
          <p className="text-[16px] leading-[1.8] text-slate-700">{project.problem}</p>
        </Block>

        <Block title="Approach">
          <ol className="space-y-4">
            {project.approach.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="mono text-[12px] mt-1 text-slate-400 min-w-[28px]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[15.5px] leading-[1.75] text-slate-700">{step}</span>
              </li>
            ))}
          </ol>
        </Block>

        <Block title="Outcomes">
          <ul className="space-y-3">
            {project.outcomes.map((o, i) => (
              <li key={i} className="flex gap-3 items-start">
                <span className="mt-1 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[hsl(var(--navy))] text-white">
                  <Check size={12} strokeWidth={3} />
                </span>
                <span className="text-[15.5px] leading-[1.75] text-slate-700">{o}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Tooling & Stack">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span
                key={s}
                className="text-[12.5px] mono uppercase tracking-[0.14em] px-3 py-1.5 rounded-sm border border-slate-200 text-slate-700 bg-white"
              >
                {s}
              </span>
            ))}
          </div>
        </Block>

        <div className="border-t border-slate-200 pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-slate-500 mono mb-1">
              Note
            </div>
            <div className="text-[14px] text-slate-600 max-w-xl">
              This is a placeholder case study. Real images, drawings, and detailed write-ups
              will replace this content.
            </div>
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 bg-[hsl(var(--navy))] text-white text-[14px] font-medium px-4 py-2.5 rounded-sm hover:bg-[hsl(var(--navy-deep))] transition-colors"
          >
            Discuss this project <ArrowUpRight size={15} />
          </a>
        </div>
      </section>

      {/* Prev / Next */}
      <section className="border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to={`/projects/${prev.slug}`}
            className="group border border-slate-200 hover:border-[hsl(var(--navy))] rounded-sm p-6 transition-colors flex items-center gap-5"
          >
            <ArrowLeft size={18} className="text-[hsl(var(--navy))] group-hover:-translate-x-1 transition-transform" />
            <div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-slate-500 mono">Previous</div>
              <div className="text-[15px] font-medium text-[hsl(var(--navy))] mt-1">{prev.name} · {prev.subtitle}</div>
            </div>
          </Link>
          <Link
            to={`/projects/${next.slug}`}
            className="group border border-slate-200 hover:border-[hsl(var(--navy))] rounded-sm p-6 transition-colors flex items-center justify-end gap-5 text-right"
          >
            <div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-slate-500 mono">Next</div>
              <div className="text-[15px] font-medium text-[hsl(var(--navy))] mt-1">{next.name} · {next.subtitle}</div>
            </div>
            <ArrowRight size={18} className="text-[hsl(var(--navy))] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function Meta({ label, value }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-[0.18em] text-slate-500 mono mb-1">
        {label}
      </div>
      <div className="text-[13.5px] text-[hsl(var(--navy))] font-medium leading-snug">{value}</div>
    </div>
  );
}

function Block({ title, children }) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-5">
        <span className="h-px w-8 bg-[hsl(var(--navy))]" />
        <div className="text-[11px] uppercase tracking-[0.22em] text-[hsl(var(--navy))] mono">
          {title}
        </div>
      </div>
      {children}
    </div>
  );
}

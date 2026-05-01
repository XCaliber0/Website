import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../mock";

export default function Projects() {
  const allTags = useMemo(() => {
    const set = new Set();
    projects.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set)];
  }, []);
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((p) => p.tags.includes(filter));
  }, [filter]);

  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-12">
          <div className="text-[11px] uppercase tracking-[0.22em] text-slate-500 mono mb-4">
            — Projects
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[hsl(var(--navy))] leading-[1.05] max-w-3xl">
            Selected engineering work.
          </h1>
          <p className="mt-5 text-[15.5px] text-slate-600 max-w-2xl">
            A curated set of projects across mechanical design, mechatronics, thermal systems,
            and manufacturing engineering. Click any project to read the full case study.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-12">
        <div className="flex flex-wrap gap-2">
          {allTags.map((t) => {
            const active = filter === t;
            return (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`text-[12.5px] mono uppercase tracking-[0.14em] px-3.5 py-2 rounded-sm border transition-colors ${
                  active
                    ? "bg-[hsl(var(--navy))] text-white border-[hsl(var(--navy))]"
                    : "bg-white text-slate-600 border-slate-200 hover:border-[hsl(var(--navy))] hover:text-[hsl(var(--navy))]"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </section>

      {/* List */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {filtered.map((p, idx) => (
            <Link
              key={p.slug}
              to={`/projects/${p.slug}`}
              className="project-card group grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 py-8 md:py-10 items-center hover:bg-slate-50/60 -mx-4 md:-mx-6 px-4 md:px-6 transition-colors"
            >
              <div className="md:col-span-1 text-[11px] mono text-slate-400 uppercase tracking-[0.18em]">
                {String(idx + 1).padStart(2, "0")}
              </div>
              <div className="md:col-span-4 overflow-hidden rounded-sm bg-slate-100 aspect-[16/10]">
                <img
                  src={p.cover}
                  alt={p.name}
                  className="project-image w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="md:col-span-5">
                <div className="text-[11px] uppercase tracking-[0.18em] text-slate-500 mono mb-2">
                  {p.tags.join(" / ")}
                </div>
                <div className="text-2xl font-display text-[hsl(var(--navy))]">{p.name}</div>
                <div className="text-[15.5px] text-slate-700 mt-1">{p.subtitle}</div>
                <p className="mt-2 text-[14px] text-slate-500 leading-relaxed line-clamp-2">
                  {p.summary}
                </p>
              </div>
              <div className="md:col-span-2 flex md:justify-end">
                <span className="inline-flex items-center gap-2 text-[13px] text-[hsl(var(--navy))] mono uppercase tracking-[0.14em]">
                  Case study <ArrowUpRight size={15} className="project-arrow" />
                </span>
              </div>
            </Link>
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="py-16 text-center text-slate-500 text-[14px]">No projects match this filter.</div>
        )}
      </section>
    </div>
  );
}

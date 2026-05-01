import React from "react";
import { Download, Printer, Mail, MapPin, Phone } from "lucide-react";
import { useToast } from "../hooks/use-toast";
import {
  profile,
  experience,
  education,
  skills,
  certifications,
} from "../mock";

export default function Resume() {
  const { toast } = useToast();

  const handleDownload = () => {
    toast({
      title: "Resume download",
      description:
        "Placeholder — hook this button up to a real PDF asset when ready.",
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div>
      {/* Top bar */}
      <section className="border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-12 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-slate-500 mono mb-4">
              — Curriculum Vitæ
            </div>
            <h1 className="font-display text-4xl sm:text-5xl text-[hsl(var(--navy))]">Resume.</h1>
            <p className="mt-3 text-[15px] text-slate-600 max-w-xl">
              A working summary of experience, education, and tools. Print-friendly,
              and downloadable as a PDF.
            </p>
          </div>
          <div className="flex gap-3 print:hidden">
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-2 bg-[hsl(var(--navy))] text-white text-[14px] font-medium px-4 py-2.5 rounded-sm hover:bg-[hsl(var(--navy-deep))] transition-colors"
            >
              <Download size={15} /> Download PDF
            </button>
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 text-[14px] font-medium text-[hsl(var(--navy))] px-4 py-2.5 rounded-sm border border-slate-300 hover:border-[hsl(var(--navy))] transition-colors"
            >
              <Printer size={15} /> Print
            </button>
          </div>
        </div>
      </section>

      {/* Resume body */}
      <section className="max-w-5xl mx-auto px-6 lg:px-10 py-20">
        <div className="bg-white border border-slate-200 rounded-sm p-8 sm:p-12 lg:p-16 print:border-0 print:p-0">
          {/* Name block */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-slate-200">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl text-[hsl(var(--navy))]">{profile.name}</h2>
              <div className="mt-1 text-[14px] uppercase tracking-[0.18em] text-slate-500 mono">
                {profile.title}
              </div>
            </div>
            <div className="text-[13.5px] text-slate-600 space-y-1.5">
              <div className="flex items-center gap-2"><Mail size={14} className="text-[hsl(var(--navy))]" /> {profile.email}</div>
              <div className="flex items-center gap-2"><Phone size={14} className="text-[hsl(var(--navy))]" /> {profile.phone}</div>
              <div className="flex items-center gap-2"><MapPin size={14} className="text-[hsl(var(--navy))]" /> {profile.location}</div>
            </div>
          </div>

          {/* Summary */}
          <Section title="Summary">
            <p className="text-[15px] leading-relaxed text-slate-700">{profile.summary}</p>
          </Section>

          {/* Experience */}
          <Section title="Experience">
            <div className="space-y-8">
              {experience.map((e) => (
                <div key={e.company}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <div>
                      <div className="text-[16px] font-medium text-[hsl(var(--navy))]">
                        {e.role} · <span className="text-slate-700">{e.company}</span>
                      </div>
                      <div className="text-[13px] text-slate-500">{e.location}</div>
                    </div>
                    <div className="text-[12.5px] mono text-slate-500">{e.period}</div>
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {e.bullets.map((b, i) => (
                      <li key={i} className="text-[14.5px] leading-relaxed text-slate-700 flex gap-3">
                        <span className="mt-2 h-1 w-1 rounded-full bg-[hsl(var(--navy))] flex-shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Section>

          {/* Education */}
          <Section title="Education">
            <div className="space-y-5">
              {education.map((ed) => (
                <div key={ed.degree} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <div className="text-[15.5px] font-medium text-[hsl(var(--navy))]">{ed.degree}</div>
                    <div className="text-[13.5px] text-slate-700">{ed.school}</div>
                    <div className="text-[13px] text-slate-500">{ed.detail}</div>
                  </div>
                  <div className="text-[12.5px] mono text-slate-500">{ed.period}</div>
                </div>
              ))}
            </div>
          </Section>

          {/* Skills */}
          <Section title="Skills">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4 text-[14.5px]">
              <SkillRow label="CAD" items={skills.cad} />
              <SkillRow label="Analysis" items={skills.analysis} />
              <SkillRow label="Manufacturing" items={skills.manufacturing} />
              <SkillRow label="Programming" items={skills.programming} />
              <SkillRow label="Domains" items={skills.domains} />
            </div>
          </Section>

          {/* Certifications */}
          <Section title="Certifications" last>
            <ul className="space-y-1.5">
              {certifications.map((c) => (
                <li key={c} className="text-[14.5px] text-slate-700 flex items-center gap-3">
                  <span className="h-px w-4 bg-slate-300" />
                  {c}
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </section>
    </div>
  );
}

function Section({ title, children, last }) {
  return (
    <div className={`pt-8 ${last ? "" : "pb-2"}`}>
      <div className="text-[11px] uppercase tracking-[0.22em] text-slate-500 mono mb-4">{title}</div>
      {children}
    </div>
  );
}

function SkillRow({ label, items }) {
  return (
    <div className="flex gap-4">
      <div className="min-w-[110px] text-[12.5px] mono text-slate-500 mt-0.5 uppercase tracking-[0.16em]">
        {label}
      </div>
      <div className="text-[14.5px] text-slate-700 leading-relaxed">
        {items.join(" · ")}
      </div>
    </div>
  );
}

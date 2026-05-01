import React, { useState, useRef, useEffect } from "react";
import { ArrowUpRight, X, HardHat, FileText, ExternalLink } from "lucide-react";
import { projects } from "../mock";

export default function Projects() {
  const [activeSlug, setActiveSlug] = useState(null);
  const panelRef = useRef(null);

  const active = projects.find((p) => p.slug === activeSlug) || null;

  useEffect(() => {
    if (active && panelRef.current) {
      panelRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [activeSlug, active]);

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
            A growing collection of projects across mechanical design, mechatronics, thermal
            systems, manufacturing engineering, and other fields of science. Click any image
            to read a quick overview.
          </p>
        </div>
      </section>

      {/* 3x3 grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.slice(0, 9).map((p, idx) => {
            if (p.underConstruction) {
              return <UnderConstructionCard key={p.slug} index={idx} />;
            }
            const isActive = activeSlug === p.slug;
            return (
              <button
                key={p.slug}
                onClick={() => setActiveSlug(isActive ? null : p.slug)}
                className={`project-card group text-left bg-white border rounded-sm overflow-hidden transition-all ${
                  isActive
                    ? "border-[hsl(var(--navy))] shadow-[0_8px_30px_rgba(15,36,63,0.12)]"
                    : "border-slate-200 hover:border-[hsl(var(--navy))]"
                }`}
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-100 relative">
                  {p.coverIsPdf ? (
                    <div className="absolute inset-0 pointer-events-none">
                      <iframe
                        src={`${p.cover}#toolbar=0&navpanes=0&scrollbar=0&view=FitH&zoom=page-width`}
                        title={p.name}
                        className="w-full h-full border-0 pointer-events-none"
                      />
                      <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 text-[10px] mono uppercase tracking-[0.18em] text-white bg-[hsl(var(--navy))]/85 backdrop-blur px-2 py-1 rounded-sm">
                        <FileText size={11} /> PDF
                      </div>
                    </div>
                  ) : (
                    <img
                      src={p.cover}
                      alt={p.name}
                      loading={idx > 2 ? "lazy" : "eager"}
                      className="project-image w-full h-full object-cover"
                    />
                  )}
                  <div
                    className={`absolute inset-0 transition-colors ${
                      isActive
                        ? "bg-[hsl(var(--navy))]/10"
                        : "group-hover:bg-[hsl(var(--navy))]/5"
                    }`}
                  />
                  <span className="absolute top-3 left-3 text-[10px] mono uppercase tracking-[0.18em] text-white bg-[hsl(var(--navy))]/85 backdrop-blur px-2 py-1 rounded-sm">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="px-5 py-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[16px] font-display text-[hsl(var(--navy))] leading-tight truncate">
                      {p.name}
                    </div>
                    <div className="text-[12.5px] text-slate-500 mt-0.5 truncate">
                      {p.subtitle}
                    </div>
                  </div>
                  <span
                    className={`text-[11px] mono uppercase tracking-[0.16em] flex-shrink-0 transition-colors ${
                      isActive
                        ? "text-[hsl(var(--navy))]"
                        : "text-slate-400 group-hover:text-[hsl(var(--navy))]"
                    }`}
                  >
                    {isActive ? "Open" : "View"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Expandable description panel */}
        <div ref={panelRef} className="scroll-mt-24">
          {active && <ExpandPanel project={active} onClose={() => setActiveSlug(null)} />}
        </div>
      </section>
    </div>
  );
}

/* -----------------------------  Under Construction Card  ----------------------------- */

function UnderConstructionCard({ index }) {
  return (
    <div
      aria-disabled="true"
      className="relative bg-slate-50 border border-dashed border-slate-300 rounded-sm overflow-hidden opacity-70 cursor-not-allowed select-none"
    >
      <div className="aspect-[4/3] relative bg-[repeating-linear-gradient(45deg,_#f1f5f9_0px,_#f1f5f9_12px,_#e2e8f0_12px,_#e2e8f0_24px)] flex items-center justify-center">
        <HardHat size={32} className="text-slate-400" strokeWidth={1.5} />
        <span className="absolute top-3 left-3 text-[10px] mono uppercase tracking-[0.18em] text-slate-500 bg-white/90 px-2 py-1 rounded-sm border border-slate-200">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="px-5 py-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[16px] font-display text-slate-500 leading-tight truncate">
            Under Construction
          </div>
          <div className="text-[12.5px] text-slate-400 mt-0.5 truncate">Coming soon</div>
        </div>
        <span className="text-[11px] mono uppercase tracking-[0.16em] text-slate-400">
          —
        </span>
      </div>
    </div>
  );
}

/* -----------------------------  Expand Panel  ----------------------------- */

function ExpandPanel({ project, onClose }) {
  const p = project;
  const descriptionParagraphs = Array.isArray(p.description)
    ? p.description
    : p.description
    ? [p.description]
    : [];

  return (
    <div className="mt-12 border border-slate-200 rounded-sm bg-white overflow-hidden fade-up relative">
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 z-10 p-1.5 text-slate-400 hover:text-[hsl(var(--navy))] bg-white/80 backdrop-blur rounded-sm transition-colors"
      >
        <X size={18} />
      </button>

      <div className="p-8 lg:p-10 border-b border-slate-200">
        <div className="text-[11px] uppercase tracking-[0.22em] text-slate-500 mono mb-3">
          {(p.tags || []).join(" / ")}
        </div>
        <h2 className="font-display text-3xl lg:text-4xl text-[hsl(var(--navy))] leading-tight">
          {p.name}
        </h2>
        <div className="text-[15.5px] text-slate-700 mt-1">{p.subtitle}</div>
      </div>

      <div className="p-8 lg:p-10">
        {/* Images-to-be-uploaded note */}
        {p.imagesNote && (
          <div className="mb-6 inline-flex items-center gap-2 text-[12.5px] mono uppercase tracking-[0.16em] text-slate-500 bg-slate-50 border border-dashed border-slate-300 px-3 py-1.5 rounded-sm">
            [ Images to be uploaded ]
          </div>
        )}

        {/* Extra images at the top of the panel (e.g. Rover_2) */}
        {p.extraImages && p.extraImages.length > 0 && (
          <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {p.extraImages.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`${p.name} — ${i + 1}`}
                className="w-full h-auto rounded-sm border border-slate-200"
                loading="lazy"
              />
            ))}
          </div>
        )}

        {/* Embedded PDF (e.g. Nuclear Power Presentation) */}
        {p.pdfUrl && (
          <div className="mb-8">
            <div className="flex items-center justify-between px-4 py-2.5 border border-slate-200 border-b-0 rounded-t-sm bg-slate-50">
              <div className="flex items-center gap-2 text-[12px] text-slate-600 mono">
                <FileText size={13} className="text-[hsl(var(--navy))]" />
                {p.name}.pdf
              </div>
              <a
                href={p.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[12px] text-slate-600 hover:text-[hsl(var(--navy))] mono"
              >
                Open in new tab <ExternalLink size={12} />
              </a>
            </div>
            <iframe
              src={`${p.pdfUrl}#view=FitH&toolbar=0&navpanes=0`}
              title={p.name}
              className="w-full h-[640px] border border-slate-200 rounded-b-sm bg-slate-100"
            />
          </div>
        )}

        {/* Long-form description (paragraphs) */}
        {descriptionParagraphs.length > 0 && (
          <div className="space-y-5">
            {descriptionParagraphs.map((para, i) => (
              <p key={i} className="text-[15.5px] leading-[1.8] text-slate-700">
                {para}
              </p>
            ))}
          </div>
        )}

        {/* Closing text (used below the PDF) */}
        {p.closingText && (
          <p className="text-[15.5px] leading-[1.8] text-slate-700">{p.closingText}</p>
        )}

        {/* Close CTA */}
        <div className="mt-10 border-t border-slate-200 pt-6 flex flex-wrap gap-3">
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[hsl(var(--navy))] px-4 py-2.5 rounded-sm border border-slate-300 hover:border-[hsl(var(--navy))] transition-colors"
          >
            Close preview
          </button>
          {p.pdfUrl && (
            <a
              href={p.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[hsl(var(--navy))] text-white text-[13.5px] font-medium px-4 py-2.5 rounded-sm hover:bg-[hsl(var(--navy-deep))] transition-colors"
            >
              Open PDF <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

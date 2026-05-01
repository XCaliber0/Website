import React, { useState } from "react";
import { Download, Printer, FileText, ExternalLink } from "lucide-react";
import { profile } from "../mock";

export default function Resume() {
  const [iframeFailed, setIframeFailed] = useState(false);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = profile.resumeUrl;
    link.download = "Akira-Gopal-Resume.pdf";
    link.target = "_blank";
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    // Open the PDF in a new tab and trigger print from there
    const w = window.open(profile.resumeUrl, "_blank", "noopener,noreferrer");
    if (w) {
      // Some browsers will block scripted print; user can still hit Ctrl/Cmd+P
      w.addEventListener("load", () => {
        try {
          w.focus();
          w.print();
        } catch (e) {
          // no-op; user can print manually
        }
      });
    }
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
              The full document, embedded below. Download a copy or print directly from the buttons.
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

      {/* Embedded resume */}
      <section className="max-w-5xl mx-auto px-6 lg:px-10 py-16">
        <div className="border border-slate-200 rounded-sm bg-white overflow-hidden shadow-[0_8px_28px_rgba(15,36,63,0.06)]">
          {/* Mock toolbar */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-200 bg-slate-50">
            <div className="flex items-center gap-2 text-[12px] text-slate-600 mono">
              <FileText size={13} className="text-[hsl(var(--navy))]" />
              Akira-Gopal-Resume.pdf
            </div>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[12px] text-slate-600 hover:text-[hsl(var(--navy))] mono"
            >
              Open in new tab <ExternalLink size={12} />
            </a>
          </div>

          {!iframeFailed ? (
            <iframe
              src={`${profile.resumeUrl}#view=FitH&toolbar=0&navpanes=0`}
              title="Akira Gopal Resume"
              className="w-full h-[1100px] bg-slate-100"
              onError={() => setIframeFailed(true)}
            />
          ) : (
            <div className="p-12 text-center">
              <p className="text-slate-600 text-[15px]">
                Couldn't render the PDF inline.{" "}
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[hsl(var(--navy))] underline underline-offset-4"
                >
                  Open the resume in a new tab
                </a>
                .
              </p>
            </div>
          )}
        </div>

        {/* Mobile fallback (small screens often can't render PDFs in iframes well) */}
        <div className="mt-6 sm:hidden text-center">
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[14px] text-[hsl(var(--navy))] underline underline-offset-4"
          >
            Open the resume <ExternalLink size={14} />
          </a>
        </div>
      </section>
    </div>
  );
}

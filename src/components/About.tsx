"use client";

import { portfolioData } from "@/data/portfolio";
import { Reveal, useApp } from "./AppContext";

export function About() {
  const { locale } = useApp();
  const { about } = portfolioData;

  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-24 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Left Index Column */}
            <div className="lg:col-span-4 min-w-0 space-y-3">
              <div className="font-mono text-xs font-semibold tracking-widest uppercase text-accent">
                {about.index} / {about.eyebrow[locale]}
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-ink leading-snug">
                {about.heading[locale]}
              </h2>
            </div>

            {/* Right Narrative & Facts */}
            <div className="lg:col-span-8 min-w-0 space-y-8">
              <div className="space-y-4 text-base text-muted leading-relaxed">
                {about.paragraphs[locale].map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Verified Facts Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {about.facts.map((fact, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-border bg-surface p-4 sm:p-5"
                  >
                    <div className="font-mono text-[11px] uppercase tracking-wider text-muted mb-1">
                      {fact.label[locale]}
                    </div>
                    <div className="text-sm font-semibold text-ink leading-snug">
                      {fact.value[locale]}
                    </div>
                  </div>
                ))}
              </div>

              {/* Qualitative Strengths (replacing progress bars) */}
              <div className="pt-4">
                <h3 className="font-mono text-xs uppercase tracking-widest text-muted mb-4">
                  {about.strengthsTitle[locale]}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {about.strengths.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-border bg-surface-alt/60 p-4 sm:p-5 hover:border-accent/50 transition-colors"
                    >
                      <div className="font-display font-bold text-base text-ink mb-1.5">
                        {item.title[locale]}
                      </div>
                      <p className="text-sm text-muted leading-relaxed">
                        {item.detail[locale]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

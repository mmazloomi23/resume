"use client";

import { BookOpenCheck, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal, useApp } from "./AppContext";

export function Education() {
  const { locale } = useApp();
  const { education } = portfolioData;

  return (
    <section id="education" className="scroll-mt-20 py-20 sm:py-24 border-b border-border bg-surface-alt/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl space-y-3 mb-12 sm:mb-16">
            <div className="font-mono text-xs font-semibold tracking-widest uppercase text-accent">
              {education.index} / {education.eyebrow[locale]}
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-tight text-ink">
              {education.heading[locale]}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {education.items.map((item, idx) => (
              <article
                key={item.id}
                className="rounded-2xl border border-border bg-surface p-6 sm:p-7 flex flex-col justify-between hover:border-accent/50 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-accent/10 text-accent">
                      <GraduationCap className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-md font-mono text-[11px] font-semibold ${
                        idx === 0
                          ? "bg-accent/15 text-accent"
                          : "bg-surface-alt text-muted"
                      }`}
                    >
                      {item.status[locale]}
                    </span>
                  </div>

                  <div className="font-mono text-xs text-muted mb-1">
                    {item.period[locale]}
                  </div>
                  <h3 className="font-display font-bold text-xl text-ink">
                    {item.degree[locale]}
                  </h3>
                  <p className="mt-1 text-base font-medium text-accent">
                    {item.field[locale]}
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    {item.institution[locale]}
                  </p>
                </div>

                {item.note && (
                  <p className="mt-5 pt-4 border-t border-border text-xs sm:text-sm text-muted leading-relaxed">
                    {item.note[locale]}
                  </p>
                )}
              </article>
            ))}
          </div>

          {/* Standards & Frameworks Callout */}
          <div className="mt-8 rounded-2xl bg-obsidian text-obsidian-ink border border-white/10 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-accent/20 text-accent flex items-center justify-center shrink-0 mt-0.5">
                <BookOpenCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <div className="font-mono text-xs uppercase tracking-wider text-accent">
                  {education.standardsCallout.label[locale]}
                </div>
                <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                  {education.standardsCallout.title[locale]}
                </h3>
                <p className="text-sm text-white/75 max-w-3xl leading-relaxed">
                  {education.standardsCallout.description[locale]}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

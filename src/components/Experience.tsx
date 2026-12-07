"use client";

import { Building2, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal, useApp } from "./AppContext";

export function Experience() {
  const { locale } = useApp();
  const { experience } = portfolioData;

  return (
    <section id="experience" className="scroll-mt-20 py-20 sm:py-24 border-b border-border bg-surface-alt/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl space-y-3 mb-12 sm:mb-16">
            <div className="font-mono text-xs font-semibold tracking-widest uppercase text-accent">
              {experience.index} / {experience.eyebrow[locale]}
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-tight text-ink">
              {experience.heading[locale]}
            </h2>
          </div>

          <div className="relative space-y-8 before:hidden md:before:block before:absolute before:top-3 before:bottom-3 before:start-[19px] before:w-px before:bg-border">
            {experience.items.map((item, idx) => (
              <article
                key={item.id}
                className="relative md:ps-14"
              >
                {/* Timeline node */}
                <div
                  aria-hidden="true"
                  className={`hidden md:flex absolute start-0 top-6 w-10 h-10 rounded-full border items-center justify-center font-mono text-xs font-bold ${
                    idx === 0
                      ? "bg-accent text-white border-accent shadow-sm"
                      : "bg-surface text-muted border-border"
                  }`}
                >
                  0{idx + 1}
                </div>

                <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 hover:border-accent/50 transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <span className="font-mono text-xs font-semibold text-accent">
                      {item.period[locale]}
                    </span>
                    {item.badge && (
                      <span className="px-2.5 py-1 rounded-md bg-accent/10 text-accent font-mono text-[11px] font-semibold">
                        {item.badge[locale]}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-bold text-xl sm:text-2xl text-ink tracking-tight">
                    {item.role[locale]}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted">
                    <span className="inline-flex items-center gap-1.5 font-medium text-ink/80">
                      <Building2 className="w-4 h-4 text-muted" aria-hidden="true" />
                      {item.organization[locale]}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-muted" aria-hidden="true" />
                      {item.location[locale]}
                    </span>
                  </div>

                  <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
                    {item.summary[locale]}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {item.highlights[locale].map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-3 text-sm text-ink/90 leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-5 border-t border-border flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md border border-border bg-bg font-mono text-xs text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

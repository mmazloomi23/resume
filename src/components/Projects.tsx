"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Clock, ExternalLink, FolderKanban, X } from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { Reveal, useApp } from "./AppContext";

type FilterId = "all" | "ai" | "research" | "standards";

export function Projects() {
  const { locale } = useApp();
  const { projects } = portfolioData;
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredItems =
    activeFilter === "all"
      ? projects.items
      : projects.items.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="scroll-mt-20 py-20 sm:py-24 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div className="max-w-2xl space-y-3">
              <div className="font-mono text-xs font-semibold tracking-widest uppercase text-accent">
                {projects.index} / {projects.eyebrow[locale]}
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-tight text-ink">
                {projects.heading[locale]}
              </h2>
              <p className="text-sm text-muted leading-relaxed">
                {projects.notice[locale]}
              </p>
            </div>

            {/* Category Filters */}
            <div
              role="tablist"
              aria-label={locale === "en" ? "Filter projects" : "فیلتر پروژه‌ها"}
              className="flex flex-wrap gap-2"
            >
              {projects.filters.map((filter) => {
                const active = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-mono font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      active
                        ? "bg-accent text-white border-accent"
                        : "bg-surface text-muted border-border hover:text-ink hover:border-accent/50"
                    }`}
                  >
                    {filter.label[locale]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((project, idx) => (
              <article
                key={project.id}
                className="group rounded-2xl border border-border bg-surface p-6 sm:p-7 flex flex-col justify-between hover:border-accent transition-all duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-mono text-xs text-muted">
                      0{idx + 1} · {project.category.toUpperCase()}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-alt text-muted font-mono text-[11px]">
                      <Clock className="w-3 h-3 text-accent" aria-hidden="true" />
                      {project.statusLabel[locale]}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-ink group-hover:text-accent transition-colors leading-snug">
                    {project.title[locale]}
                  </h3>

                  <div className="mt-1.5 font-mono text-xs text-muted">
                    {project.context[locale]}
                  </div>

                  <p className="mt-4 text-sm text-muted leading-relaxed">
                    {project.description[locale]}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-border space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-bg border border-border font-mono text-[11px] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-accent hover:text-accent-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                    >
                      <span>
                        {locale === "en" ? "View Scope & Highlights" : "مشاهده جزئیات پروژه"}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    {project.codeUrl && (
                      <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono text-muted hover:text-ink"
                      >
                        <span>Code</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}

            {/* Extensible Placeholder Slot for Future Portfolio Additions */}
            <article className="rounded-2xl border border-dashed border-border bg-surface-alt/40 p-6 sm:p-7 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl border border-border bg-surface flex items-center justify-center text-muted">
                  <FolderKanban className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-lg text-ink">
                  {locale === "en"
                    ? "Additional Portfolio Releases Coming Soon"
                    : "پروژه‌های تکمیلی به‌زودی"}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {locale === "en"
                    ? "Open-source RAG architectures, LangGraph agent workflows, and engineering toolkits are being documented for public release."
                    : "مستندات فنی، نمونه‌های LangGraph و ابزارهای مهندسی مرتبط با هوش مصنوعی پس از انتشار عمومی در این بخش قرار می‌گیرند."}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/70">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-ink hover:text-accent transition-colors"
                >
                  <span>
                    {locale === "en" ? "Request Technical Walkthrough" : "درخواست معرفی تخصصی"}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </Reveal>
      </div>

      {/* Interactive Scope Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-mono text-xs text-accent mb-1">
                  {selectedProject.context[locale]}
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display font-bold text-xl sm:text-2xl text-ink"
                >
                  {selectedProject.title[locale]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={locale === "en" ? "Close details" : "بستن پنجره"}
                className="w-9 h-9 rounded-lg border border-border bg-bg text-ink hover:border-accent hover:text-accent flex items-center justify-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm sm:text-base text-muted leading-relaxed">
              {selectedProject.description[locale]}
            </p>

            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-muted mb-2.5">
                {locale === "en" ? "Verified Resume Highlights" : "نکات و دستاوردهای کلیدی"}
              </div>
              <ul className="space-y-2">
                {selectedProject.highlights[locale].map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-ink">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded bg-bg border border-border font-mono text-xs text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="font-mono text-xs text-accent">
                {selectedProject.statusLabel[locale]}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

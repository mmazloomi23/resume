"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Award, Cpu, FileDown, MapPin, ShieldCheck } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useApp } from "./AppContext";

export function Hero() {
  const { locale } = useApp();
  const { person, hero } = portfolioData;

  return (
    <section
      id="top"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 border-b border-border bg-arch-grid overflow-hidden"
    >
      {/* Subtle architectural accent wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 end-0 w-[420px] h-[420px] rounded-full bg-accent/10 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Primary Editorial Column */}
          <div className="lg:col-span-7 min-w-0 space-y-6">
            <div className="inline-flex max-w-full items-center gap-2.5 px-3 py-1.5 rounded-md border border-border bg-surface text-[11px] sm:text-xs font-mono tracking-wide text-muted">
              <span className="w-2 h-2 rounded-full bg-accent shrink-0" aria-hidden="true" />
              <span className="leading-snug">{hero.eyebrow[locale]}</span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.12] tracking-[-0.03em] text-ink">
              {hero.headline[locale]}
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-2xl">
              {hero.subheadline[locale]}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#experience"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-accent text-white font-medium text-sm hover:bg-accent-hover transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <span>{hero.primaryCta[locale]}</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-border bg-surface text-ink font-medium text-sm hover:border-accent hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>{hero.secondaryCta[locale]}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            {/* Verified Metrics Strip */}
            <div className="pt-8 mt-8 border-t border-border grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              {hero.metrics.map((metric, idx) => (
                <div key={idx} className="space-y-1 border-s-2 border-accent/40 ps-3">
                  <div className="font-display font-bold text-lg sm:text-2xl text-ink tracking-tight">
                    {metric.value[locale]}
                  </div>
                  <div className="text-xs text-muted leading-snug">
                    {metric.label[locale]}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Identity Dossier Card */}
          <div className="lg:col-span-5 min-w-0">
            <div className="relative rounded-2xl bg-obsidian text-obsidian-ink border border-white/10 p-6 sm:p-7 shadow-xl">
              {/* Architectural corner ticks */}
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-white/50 pb-4 border-b border-white/10">
                <span>{locale === "en" ? "EXECUTIVE DOSSIER" : "پرونده تخصصی"}</span>
                <span className="inline-flex items-center gap-1.5 text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  NIDC · NIOC
                </span>
              </div>

              <div className="mt-5 flex items-center gap-4 sm:gap-5">
                <div className="relative w-20 h-24 sm:w-24 sm:h-28 shrink-0 rounded-xl overflow-hidden border-2 border-white/20 ring-1 ring-accent/40 bg-white shadow-md">
                  <Image
                    src={person.photoPath}
                    alt={person.name[locale]}
                    fill
                    sizes="96px"
                    priority
                    className="object-cover object-top contrast-[1.03]"
                  />
                </div>
                <div className="min-w-0 space-y-1.5">
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight">
                    {person.name[locale]}
                  </h2>
                  <p className="text-xs sm:text-sm text-white/75 leading-snug">
                    {person.shortRole[locale]}
                  </p>
                  <p className="text-xs text-white/55 font-mono">
                    {person.organization[locale]}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3 text-xs sm:text-sm">
                <div className="flex items-start gap-2.5 text-white/80">
                  <Award className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{person.recognition[locale]}</span>
                </div>
                <div className="flex items-start gap-2.5 text-white/80">
                  <ShieldCheck className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{person.tenureSince[locale]}</span>
                </div>
                <div className="flex items-start gap-2.5 text-white/80">
                  <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{person.location[locale]}</span>
                </div>
                <div className="flex items-start gap-2.5 text-white/80">
                  <Cpu className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {locale === "en"
                      ? "Ph.D. Research: ML & ANN Acoustic Fault Diagnosis"
                      : "پژوهش دکتری: یادگیری ماشین و شبکه عصبی در تشخیص آسیب صوتی"}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 space-y-4">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-white/45 mb-2.5">
                    {locale === "en" ? "Core Technical Focus" : "محورهای تخصصی"}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {["RAG", "LangChain", "LangGraph", "NLP", "Python", "FastAPI", "IADC-KSA"].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded bg-white/10 border border-white/10 font-mono text-[11px] text-white/90"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                </div>

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent/60 text-xs font-mono text-white/85 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>
                    {locale === "en" ? "Original Resume (PDF · FA)" : "دریافت نسخه اصلی رزومه (PDF)"}
                  </span>
                  <FileDown className="w-4 h-4 text-accent" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

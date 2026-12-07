"use client";

import { BrainCircuit, Code2, Compass, Server } from "lucide-react";
import { portfolioData, type SkillGroup } from "@/data/portfolio";
import { Reveal, useApp } from "./AppContext";

function SkillIcon({ icon }: { icon: SkillGroup["icon"] }) {
  const cls = "w-5 h-5 text-accent";
  switch (icon) {
    case "brain":
      return <BrainCircuit className={cls} aria-hidden="true" />;
    case "code":
      return <Code2 className={cls} aria-hidden="true" />;
    case "server":
      return <Server className={cls} aria-hidden="true" />;
    case "compass":
      return <Compass className={cls} aria-hidden="true" />;
  }
}

export function Skills() {
  const { locale } = useApp();
  const { skills } = portfolioData;

  return (
    <section id="skills" className="scroll-mt-20 py-20 sm:py-24 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl space-y-3 mb-12 sm:mb-16">
            <div className="font-mono text-xs font-semibold tracking-widest uppercase text-accent">
              {skills.index} / {skills.eyebrow[locale]}
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-tight text-ink">
              {skills.heading[locale]}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.groups.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-border bg-surface p-6 sm:p-8 flex flex-col justify-between hover:border-accent/50 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="font-display font-bold text-xl text-ink">
                        {group.title[locale]}
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        {group.subtitle[locale]}
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                      <SkillIcon icon={group.icon} />
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {group.items.map((skill) => (
                      <div
                        key={skill.name}
                        className="rounded-lg border border-border bg-bg px-3.5 py-2.5 flex items-center justify-between gap-2"
                      >
                        <span className="text-sm font-medium text-ink">{skill.name}</span>
                        {skill.level && (
                          <span className="font-mono text-[11px] text-muted shrink-0">
                            {skill.level[locale]}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

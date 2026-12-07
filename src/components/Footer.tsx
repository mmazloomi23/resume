"use client";

import { ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useApp } from "./AppContext";

export function Footer() {
  const { locale } = useApp();
  const { person, contact, footer } = portfolioData;

  const socialLinks = contact.channels.filter((c) =>
    ["email", "linkedin", "telegram", "aparat"].includes(c.id)
  );

  return (
    <footer className="bg-obsidian text-obsidian-ink border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/10 font-mono text-xs font-bold text-white">
                {person.monogram}
              </span>
              <span className="font-display font-bold text-lg text-white">
                {person.name[locale]}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-white/65 max-w-xl">
              {person.title[locale]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="text-white/70 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded px-1"
              >
                {link.label[locale]}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>
            © {new Date().getFullYear()} {footer.copyright[locale]}
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/15 text-white/80 hover:border-accent hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span>{footer.backToTop[locale]}</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Globe, Menu, Moon, Sun, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useApp } from "./AppContext";

export function Navbar() {
  const { locale, toggleLocale, theme, toggleTheme } = useApp();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = portfolioData.nav.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-bg/90 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-bg/70 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <nav
        aria-label={locale === "en" ? "Primary navigation" : "ناوبری اصلی"}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
      >
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 sm:gap-3 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md px-1 py-1"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-lg bg-obsidian text-obsidian-ink font-mono text-xs font-bold tracking-wider border border-border group-hover:border-accent transition-colors">
            {portfolioData.person.monogram}
          </span>
          <span className="font-display font-bold text-sm sm:text-lg tracking-tight text-ink truncate">
            {portfolioData.person.name[locale]}
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {portfolioData.nav.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? "text-accent bg-accent/10"
                    : "text-muted hover:text-ink hover:bg-surface-alt"
                }`}
              >
                {item.label[locale]}
              </a>
            );
          })}
        </div>

        {/* Utility Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={locale === "en" ? "Switch language to Persian" : "تغییر زبان به انگلیسی"}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-border bg-surface text-xs font-mono font-semibold text-ink hover:border-accent hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Globe className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{locale === "en" ? "FA" : "EN"}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "light"
                ? locale === "en"
                  ? "Switch to dark theme"
                  : "تغییر به حالت تیره"
                : locale === "en"
                ? "Switch to light theme"
                : "تغییر به حالت روشن"
            }
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-border bg-surface text-ink hover:border-accent hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {theme === "light" ? (
              <Moon className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Sun className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={locale === "en" ? "Toggle navigation menu" : "باز کردن منوی ناوبری"}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-border bg-surface text-ink hover:border-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {isMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden border-b border-border bg-surface/95 backdrop-blur-md px-4 py-4 space-y-1 shadow-lg"
        >
          {portfolioData.nav.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "text-accent bg-accent/10"
                    : "text-ink hover:bg-surface-alt"
                }`}
              >
                {item.label[locale]}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}

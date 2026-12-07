"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Building,
  Check,
  Copy,
  Linkedin,
  Mail,
  Phone,
  Send,
  Video,
} from "lucide-react";
import { portfolioData, type ContactChannel } from "@/data/portfolio";
import { Reveal, useApp } from "./AppContext";

function ChannelIcon({ icon }: { icon: ContactChannel["icon"] }) {
  const cls = "w-5 h-5 text-accent";
  switch (icon) {
    case "mail":
      return <Mail className={cls} aria-hidden="true" />;
    case "phone":
      return <Phone className={cls} aria-hidden="true" />;
    case "building":
      return <Building className={cls} aria-hidden="true" />;
    case "linkedin":
      return <Linkedin className={cls} aria-hidden="true" />;
    case "send":
      return <Send className={cls} aria-hidden="true" />;
    case "video":
      return <Video className={cls} aria-hidden="true" />;
  }
}

export function Contact() {
  const { locale } = useApp();
  const { contact } = portfolioData;
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2000);
    } catch {
      // Clipboard API may be blocked in insecure contexts
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-24 bg-surface-alt/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl space-y-3 mb-12">
            <div className="font-mono text-xs font-semibold tracking-widest uppercase text-accent">
              {contact.index} / {contact.eyebrow[locale]}
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-tight text-ink">
              {contact.heading[locale]}
            </h2>
            <p className="text-base text-muted leading-relaxed">
              {contact.subtitle[locale]}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {contact.channels.map((channel) => {
              const isCopied = copiedId === channel.id;
              return (
                <div
                  key={channel.id}
                  className="rounded-2xl border border-border bg-surface p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-accent/60 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                      <ChannelIcon icon={channel.icon} />
                    </div>

                    {channel.copyable && (
                      <button
                        type="button"
                        onClick={() => handleCopy(channel.id, channel.value)}
                        aria-label={
                          locale === "en"
                            ? `Copy ${channel.label.en}`
                            : `کپی ${channel.label.fa}`
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-border bg-bg text-[11px] font-mono text-muted hover:text-ink hover:border-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-500" aria-hidden="true" />
                            <span>{locale === "en" ? "Copied" : "کپی شد"}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" aria-hidden="true" />
                            <span>{locale === "en" ? "Copy" : "کپی"}</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <div className="space-y-1">
                    <div className="font-mono text-xs uppercase tracking-wider text-muted">
                      {channel.label[locale]}
                    </div>
                    <a
                      href={channel.href}
                      target={channel.external ? "_blank" : undefined}
                      rel={channel.external ? "noopener noreferrer" : undefined}
                      dir="ltr"
                      className="group inline-flex items-center gap-1.5 text-sm sm:text-[15px] font-semibold text-ink hover:text-accent transition-colors break-words focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                    >
                      <span>{channel.value}</span>
                      <ArrowUpRight
                        className="w-4 h-4 shrink-0 opacity-60 group-hover:opacity-100 transition-opacity"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

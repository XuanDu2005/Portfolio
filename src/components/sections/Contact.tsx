"use client";

import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { contactFields } from "@/data/contact";
import { useT } from "@/i18n/LocaleContext";
import { Check, Copy, Gamepad2, Mail } from "lucide-react";
import { useState } from "react";

function localizedLabel(rawLabel: string, t: ReturnType<typeof useT>): string {
  const cf = t.contactFields;
  switch (rawLabel.toLowerCase()) {
    case "email":
      return cf.email;
    case "phone":
      return cf.phone;
    case "location":
      return cf.location;
    case "availability":
      return cf.availability;
    default:
      return rawLabel;
  }
}

export function Contact() {
  const t = useT();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const emailField = contactFields.find(
    (f) => f.label.toLowerCase() === "email",
  );

  async function handleCopy(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore clipboard failure in restricted contexts
    }
  }

  return (
    <section id="contact" className="relative py-24 md:pt-24 md:pb-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          index={t.sections.contact.index}
          label={t.sections.contact.label}
          title={t.sections.contact.title}
          description={t.sections.contact.description}
        />

        <div className="grid gap-6 lg:grid-cols-2 lg:items-stretch">
          <div className="space-y-4">
            {contactFields.map((field, index) => {
              const label = localizedLabel(field.label, t);
              const isCopyable =
                field.label.toLowerCase() === "email" ||
                field.label.toLowerCase() === "phone";
              const isCopied = copiedKey === field.label;

              return (
                <SpotlightCard
                  key={field.label}
                  delay={index * 0.06}
                  hoverLift={false}
                  className="flex items-center justify-between gap-4 p-5"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-widest text-accent uppercase">
                      {label}
                    </p>
                    {field.href ? (
                      <a
                        href={field.href}
                        className="mt-1 block truncate text-foreground transition-colors hover:text-white"
                      >
                        {field.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-foreground">{field.value}</p>
                    )}
                  </div>
                  {isCopyable && (
                    <button
                      type="button"
                      onClick={() => handleCopy(field.label, field.value)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white"
                    >
                      {isCopied ? <Check size={13} /> : <Copy size={13} />}
                      <span>
                        {isCopied
                          ? t.contactFields.copied
                          : t.contactFields.copy}
                      </span>
                    </button>
                  )}
                </SpotlightCard>
              );
            })}
          </div>

          <SpotlightCard
            delay={0.14}
            hoverLift={false}
            className="flex flex-col justify-between p-6 md:p-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                {t.contactFields.quickCardStatus}
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold text-white md:text-3xl">
                {t.contactFields.quickCardTitle}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                {t.contactFields.quickCardDesc}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {emailField?.href && (
                <Button href={emailField.href} variant="primary">
                  <Mail size={16} />
                  {t.contactFields.sendEmail}
                </Button>
              )}
              <Button href="#playground" variant="outline">
                <Gamepad2 size={16} />
                {t.contactFields.tryGame}
              </Button>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}

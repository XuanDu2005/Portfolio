"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { capabilities } from "@/data/capabilities";
import { useT } from "@/i18n/LocaleContext";
import {
  Boxes,
  Cloud,
  Database,
  FlaskConical,
  Layout,
  Lock,
  Network,
  Server,
} from "lucide-react";

const iconMap = {
  api: Network,
  database: Database,
  auth: Lock,
  architecture: Boxes,
  devops: Cloud,
  testing: FlaskConical,
  frontend: Layout,
  backend: Server,
};

const CAPABILITY_ORDER = ["frontend", "backend", "database", "devops"] as const;

export function Capabilities() {
  const t = useT();

  return (
    <section id="capabilities" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          index={t.sections.capabilities.index}
          label={t.sections.capabilities.label}
          title={t.sections.capabilities.title}
          description={t.sections.capabilities.description}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {CAPABILITY_ORDER.map((key, index) => {
            const capDict = t.capabilities[key];
            const dataTags = capabilities.find((c) => c.id === key)?.tags ?? [];
            const Icon = iconMap[key as keyof typeof iconMap] ?? Network;
            return (
              <SpotlightCard
                key={key}
                delay={index * 0.08}
                className="group p-6 md:p-7"
              >
                <div className="mb-4 inline-flex rounded-lg border border-white/15 bg-white/[0.06] p-2.5 text-white transition-transform duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-black">
                  <Icon size={20} />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {capDict.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {capDict.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {dataTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-foreground/90 transition-colors group-hover:border-white/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

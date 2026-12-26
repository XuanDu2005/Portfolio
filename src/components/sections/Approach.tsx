"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { useT } from "@/i18n/LocaleContext";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const STEP_KEYS = ["understand", "design", "build", "review"] as const;

export function Approach() {
  const t = useT();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="approach" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          index={t.sections.approach.index}
          label={t.sections.approach.label}
          title={t.sections.approach.title}
          description={t.sections.approach.description}
        />

        <div ref={containerRef} className="relative">
          {/* Base dim line */}
          <div className="absolute top-0 bottom-0 left-4 hidden w-px bg-white/10 md:block" />
          {/* Animated progress line */}
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute top-0 bottom-0 left-4 hidden w-px origin-top bg-gradient-to-b from-white via-white/70 to-white/20 md:block"
          />

          <div className="space-y-7">
            {STEP_KEYS.map((key, index) => {
              const step = t.approachSteps[key];
              const stepNum = String(index + 1).padStart(2, "0");
              return (
                <div key={key} className="group relative flex gap-6 md:pl-12">
                  <motion.div
                    initial={{ scale: 0.7, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: index * 0.1, duration: 0.35 }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 bg-black font-mono text-xs text-white shadow-[0_0_20px_rgba(255,255,255,0.12)] transition-colors group-hover:bg-white group-hover:text-black md:absolute md:top-6 md:left-0"
                  >
                    {stepNum}
                  </motion.div>
                  <SpotlightCard delay={index * 0.08} className="flex-1 p-6">
                    <h3 className="text-lg font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {step.description}
                    </p>
                  </SpotlightCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

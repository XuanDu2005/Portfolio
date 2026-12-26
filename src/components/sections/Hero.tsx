"use client";

import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CornerFrame } from "@/components/ui/CornerFrame";
import { InteractiveCard } from "@/components/ui/InteractiveCard";
import { TypingText } from "@/components/ui/TypingText";
import { profile } from "@/data/profile";
import { useT } from "@/i18n/LocaleContext";
import { Gamepad2, Mail } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  const t = useT();
  // Phrases + focusLine lấy từ dict để đổi ngôn ngữ
  const typingPhrases = t.profile.typingPhrases;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-12 px-4 py-20 md:grid-cols-2 md:items-center md:px-6 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <Badge>{t.hero.badge}</Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="mt-6 font-display text-4xl font-extrabold tracking-tight md:text-5xl lg:text-[3.5rem] lg:leading-[1.1]"
          >
            <span className="text-gradient-hero">{profile.name}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-4 text-lg text-accent md:text-xl"
          >
            {profile.title}
          </motion.p>

          <TypingText phrases={typingPhrases} />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Button href="#projects" variant="primary">
              {t.hero.viewProjects}
            </Button>
            <Button href="#playground" variant="outline">
              <Gamepad2 size={16} />
              {t.nav.playground}
            </Button>
            <Button href="#contact" variant="ghost">
              <Mail size={16} />
              {t.hero.contactMe}
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <CornerFrame className="mt-10 inline-block px-8 py-6">
              <p className="font-mono text-base text-muted md:text-lg">
                <span className="text-accent">~</span> {t.profile.focusLine}
              </p>
            </CornerFrame>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center md:justify-end"
        >
          <InteractiveCard />
        </motion.div>
      </div>
    </section>
  );
}

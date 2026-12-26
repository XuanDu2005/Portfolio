"use client";

import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { Logo } from "@/components/ui/Logo";
import { useT } from "@/i18n/LocaleContext";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const NAV_KEYS = [
  "capabilities",
  "projects",
  "approach",
  "experience",
  "playground",
  "contact",
] as const;

export function Header() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_KEYS.map((id) => document.getElementById(id)).filter(
      Boolean,
    ) as HTMLElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const navLinks = NAV_KEYS.map((key) => ({
    key,
    label: t.nav[key],
    href: `#${key}`,
  }));

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/[0.08] bg-black/75 backdrop-blur-2xl"
          : "bg-transparent",
      )}
    >
      {/* Scroll progress line */}
      <motion.div
        style={{ scaleX }}
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-px origin-left bg-gradient-to-r from-white/30 via-white to-white/40"
      />

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        <Logo />

        <nav className="hidden items-center gap-6 lg:gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive = activeId === link.key;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-1 text-sm transition-colors duration-200",
                  isActive
                    ? "text-white"
                    : "text-muted hover:text-foreground",
                )}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="header-active-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute right-0 -bottom-0.5 left-0 h-px bg-white"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher variant="pill" />
          <Button href="#contact" variant="primary">
            {t.header.connect}
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher variant="compact" />
          <button
            type="button"
            className="rounded-lg border border-white/10 p-2 text-foreground transition-colors hover:bg-white/5"
            onClick={() => setOpen(!open)}
            aria-label={open ? t.header.closeMenu : t.header.openMenu}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/[0.06] bg-black/95 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-3 px-4 py-5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm transition-colors",
                    activeId === link.key
                      ? "bg-white/10 text-white"
                      : "text-muted hover:bg-white/5 hover:text-white",
                  )}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Button href="#contact" variant="primary" className="mt-2 w-full">
                {t.header.connect}
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

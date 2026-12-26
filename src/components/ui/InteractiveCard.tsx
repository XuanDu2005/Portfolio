"use client";

import { siteConfig } from "@/data/profile";
import { useT } from "@/i18n/LocaleContext";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type TerminalEntry = {
  id: string;
  prompt?: boolean;
  text: string;
  tone?: "muted" | "accent" | "accent2" | "warm";
};

const QUICK_COMMANDS = ["help", "projects", "skills", "play", "clear"] as const;

export function InteractiveCard() {
  const t = useT();
  const i = t.interactive;
  const userHost = siteConfig.handle.toLowerCase().replace(/\s+/g, "-");
  const scrollRef = useRef<HTMLDivElement>(null);

  const initialLines: TerminalEntry[] = [
    { id: "b1", prompt: true, text: i.whoamiPrompt },
    { id: "b2", text: i.whoamiResult, tone: "muted" },
    { id: "b3", prompt: true, text: i.aboutPrompt },
    { id: "b4", text: i.aboutName, tone: "accent" },
    { id: "b5", text: i.aboutRole, tone: "accent" },
    { id: "b6", text: i.aboutStack, tone: "accent2" },
    { id: "b7", prompt: true, text: i.lsPrompt },
    { id: "b8", text: i.lsTravelmind, tone: "warm" },
    { id: "b9", text: i.lsAura, tone: "warm" },
    { id: "b10", text: i.lsBookings, tone: "warm" },
  ];

  const [entries, setEntries] = useState<TerminalEntry[]>(initialLines);
  const [command, setCommand] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setEntries([
      { id: "b1", prompt: true, text: i.whoamiPrompt },
      { id: "b2", text: i.whoamiResult, tone: "muted" },
      { id: "b3", prompt: true, text: i.aboutPrompt },
      { id: "b4", text: i.aboutName, tone: "accent" },
      { id: "b5", text: i.aboutRole, tone: "accent" },
      { id: "b6", text: i.aboutStack, tone: "accent2" },
      { id: "b7", prompt: true, text: i.lsPrompt },
      { id: "b8", text: i.lsTravelmind, tone: "warm" },
      { id: "b9", text: i.lsAura, tone: "warm" },
      { id: "b10", text: i.lsBookings, tone: "warm" },
    ]);
  }, [i]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries]);

  function runCommand(raw: string) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    const uid = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    if (cmd === "clear") {
      setEntries([]);
      setCommand("");
      return;
    }

    const next: TerminalEntry[] = [
      { id: `${uid}-p`, prompt: true, text: cmd },
    ];

    if (cmd === "help") {
      next.push({
        id: `${uid}-r1`,
        text: "available: help | whoami | projects | skills | play | contact | clear",
        tone: "muted",
      });
    } else if (cmd === "whoami") {
      next.push({ id: `${uid}-r1`, text: i.whoamiResult, tone: "accent" });
      next.push({ id: `${uid}-r2`, text: i.aboutFocus, tone: "muted" });
    } else if (cmd === "projects") {
      next.push({ id: `${uid}-r1`, text: i.lsTravelmind, tone: "warm" });
      next.push({ id: `${uid}-r2`, text: i.lsAura, tone: "warm" });
      next.push({ id: `${uid}-r3`, text: i.lsBookings, tone: "warm" });
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    } else if (cmd === "skills") {
      next.push({ id: `${uid}-r1`, text: i.aboutStack, tone: "accent" });
      document
        .getElementById("capabilities")
        ?.scrollIntoView({ behavior: "smooth" });
    } else if (cmd === "play" || cmd === "game" || cmd === "arcade") {
      next.push({
        id: `${uid}-r1`,
        text: "launching interactive arcade...",
        tone: "accent",
      });
      document
        .getElementById("playground")
        ?.scrollIntoView({ behavior: "smooth" });
    } else if (cmd === "contact") {
      next.push({
        id: `${uid}-r1`,
        text: "scrolling to contact section...",
        tone: "accent",
      });
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    } else {
      next.push({
        id: `${uid}-r1`,
        text: `command not found: ${cmd} (try 'help')`,
        tone: "muted",
      });
    }

    setEntries((prev) => [...prev.slice(-14), ...next]);
    setCommand("");
  }

  return (
    <motion.div
      className="relative w-full max-w-2xl"
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="glass-panel overflow-hidden rounded-xl border-white/[0.12] shadow-[0_24px_80px_-24px_rgba(255,255,255,0.12)]"
        onClick={() => inputRef.current?.focus()}
      >
        {/* Title bar */}
        <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.03] px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
          <span className="mx-auto font-mono text-[11px] tracking-wide text-muted">
            {i.windowTitle}
          </span>
          <span className="font-mono text-[10px] text-muted/60">
            v2.0 · live
          </span>
        </div>

        {/* Terminal body */}
        <div
          ref={scrollRef}
          className="max-h-[300px] overflow-y-auto px-5 py-5 sm:px-6 sm:py-6"
        >
          <div className="m-0 font-mono text-[12.5px] leading-[1.7] sm:text-[13px]">
            {entries.map((line, idx) => (
              <motion.div
                key={line.id}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.22, delay: idx < 10 ? idx * 0.03 : 0 }}
                className={
                  line.prompt
                    ? "text-foreground/95"
                    : line.tone === "accent"
                      ? "text-white/95"
                      : "text-muted"
                }
              >
                {line.prompt ? (
                  <>
                    <span className="text-white">
                      {i.promptUser}@{userHost}
                    </span>
                    <span className="text-muted">:~{i.prompt} </span>
                    <span>{line.text}</span>
                  </>
                ) : (
                  line.text
                )}
              </motion.div>
            ))}

            {/* Interactive prompt input */}
            <form
              className="mt-1 flex items-center"
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(command);
              }}
            >
              <span className="shrink-0 text-white">
                {i.promptUser}@{userHost}
              </span>
              <span className="shrink-0 text-muted">:~{i.prompt}&nbsp;</span>
              <input
                ref={inputRef}
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                placeholder="help"
                spellCheck={false}
                autoComplete="off"
                className="w-full min-w-0 bg-transparent font-mono text-[12.5px] text-white outline-none placeholder:text-white/25 sm:text-[13px]"
                aria-label="Terminal command input"
              />
            </form>
          </div>
        </div>

        {/* Quick clickable commands */}
        <div className="flex flex-wrap items-center gap-1.5 border-t border-white/[0.06] bg-white/[0.02] px-4 py-2.5">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                runCommand(cmd);
              }}
              className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-muted transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white"
            >
              ${cmd}
            </button>
          ))}
        </div>
      </div>

      {/* Footer hint */}
      <p className="mt-3 text-center font-mono text-[10px] tracking-[0.18em] text-muted/70 uppercase">
        {i.shortcut}
      </p>
    </motion.div>
  );
}

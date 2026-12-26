"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { useT } from "@/i18n/LocaleContext";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bug,
  Flame,
  Grid3X3,
  Play,
  RotateCcw,
  ShieldAlert,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

type GameId = "reflex" | "memory" | "bug";

function playTone(
  enabled: boolean,
  frequency: number,
  duration = 0.08,
  type: OscillatorType = "sine",
  volume = 0.045,
) {
  if (!enabled || typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Ignore audio errors on restricted devices
  }
}

export function Playground() {
  const t = useT();
  const [activeGame, setActiveGame] = useState<GameId>("bug");
  const [soundEnabled, setSoundEnabled] = useState(true);

  const tabs: Array<{
    id: GameId;
    label: string;
    desc: string;
    icon: typeof Zap;
  }> = [
    {
      id: "bug",
      label: t.playground.tabs.bug.label,
      desc: t.playground.tabs.bug.desc,
      icon: Bug,
    },
    {
      id: "reflex",
      label: t.playground.tabs.reflex.label,
      desc: t.playground.tabs.reflex.desc,
      icon: Zap,
    },
    {
      id: "memory",
      label: t.playground.tabs.memory.label,
      desc: t.playground.tabs.memory.desc,
      icon: Grid3X3,
    },
  ];

  return (
    <section id="playground" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            index={t.sections.playground.index}
            label={t.sections.playground.label}
            title={t.sections.playground.title}
            description={t.sections.playground.description}
            className="mb-0"
          />

          <button
            type="button"
            onClick={() => setSoundEnabled((v) => !v)}
            className="glass-panel glass-panel-hover inline-flex shrink-0 items-center gap-2 self-start rounded-full px-4 py-2 font-mono text-xs text-muted hover:text-foreground md:self-auto"
          >
            {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            <span>
              {soundEnabled ? t.playground.soundOn : t.playground.soundOff}
            </span>
          </button>
        </div>

        {/* Game Switcher Tabs */}
        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeGame === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveGame(tab.id);
                  playTone(soundEnabled, isActive ? 360 : 520, 0.05);
                }}
                className={cn(
                  "relative flex items-center gap-3.5 rounded-xl border p-4 text-left transition-colors duration-200",
                  isActive
                    ? "border-white/25 text-foreground"
                    : "border-white/[0.08] bg-white/[0.02] text-muted hover:border-white/15 hover:text-foreground",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="playground-active-tab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-white/[0.08]"
                  />
                )}
                <span
                  className={cn(
                    "relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors",
                    isActive
                      ? "border-white/30 bg-white text-black"
                      : "border-white/10 bg-white/5 text-foreground",
                  )}
                >
                  <Icon size={18} />
                </span>
                <span className="relative z-10 min-w-0">
                  <span className="block text-sm font-semibold">
                    {tab.label}
                  </span>
                  <span className="block truncate font-mono text-[11px] text-muted">
                    {tab.desc}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Game Stage */}
        <div className="glass-panel relative mt-6 overflow-hidden rounded-2xl p-5 sm:p-8">
          {/* Terminal top bar */}
          <div className="mb-6 flex items-center justify-between border-b border-white/[0.06] pb-4">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
              <span className="ml-2 font-mono text-[11px] text-muted">
                ~/arcade/{activeGame}.tsx
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-muted uppercase">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              interactive
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeGame}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeGame === "bug" && (
                <BugSquashGame soundEnabled={soundEnabled} />
              )}
              {activeGame === "reflex" && (
                <ReflexGame soundEnabled={soundEnabled} />
              )}
              {activeGame === "memory" && (
                <MemoryMatrixGame soundEnabled={soundEnabled} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  1. BUG SQUASH GAME (4x4 fast arcade grid)                          */
/* ------------------------------------------------------------------ */

type TileKind = "empty" | "bug" | "hot" | "prod";

const BUG_GRID_SIZE = 16;
const BUG_DURATION = 20;

function BugSquashGame({ soundEnabled }: { soundEnabled: boolean }) {
  const t = useT();
  const [phase, setPhase] = useState<"idle" | "playing" | "finished">("idle");
  const [timeLeft, setTimeLeft] = useState(BUG_DURATION);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [combo, setCombo] = useState(0);
  const [squashed, setSquashed] = useState(0);
  const [warning, setWarning] = useState<string | null>(null);
  const [tiles, setTiles] = useState<TileKind[]>(
    Array(BUG_GRID_SIZE).fill("empty"),
  );

  useEffect(() => {
    const saved = window.localStorage.getItem("cxd_game_bug_best");
    if (saved) setBest(Number(saved) || 0);
  }, []);

  const spawnTick = useCallback(() => {
    setTiles(() => {
      const next: TileKind[] = Array(BUG_GRID_SIZE).fill("empty");
      const bugCount = 2 + (Math.random() > 0.65 ? 1 : 0);
      const used = new Set<number>();
      for (let i = 0; i < bugCount; i++) {
        let idx = Math.floor(Math.random() * BUG_GRID_SIZE);
        while (used.has(idx)) idx = Math.floor(Math.random() * BUG_GRID_SIZE);
        used.add(idx);
        next[idx] = Math.random() > 0.8 ? "hot" : "bug";
      }
      if (Math.random() > 0.35) {
        let idx = Math.floor(Math.random() * BUG_GRID_SIZE);
        while (used.has(idx)) idx = Math.floor(Math.random() * BUG_GRID_SIZE);
        next[idx] = "prod";
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (phase !== "playing") return;
    spawnTick();
    const spawner = window.setInterval(spawnTick, 920);
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setPhase("finished");
          setTiles(Array(BUG_GRID_SIZE).fill("empty"));
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      window.clearInterval(spawner);
      window.clearInterval(timer);
    };
  }, [phase, spawnTick]);

  useEffect(() => {
    if (phase === "finished") {
      playTone(soundEnabled, 660, 0.14, "triangle");
      if (score > best) {
        setBest(score);
        window.localStorage.setItem("cxd_game_bug_best", String(score));
      }
    }
  }, [phase, score, best, soundEnabled]);

  function startGame() {
    setScore(0);
    setCombo(0);
    setSquashed(0);
    setWarning(null);
    setTimeLeft(BUG_DURATION);
    setPhase("playing");
    playTone(soundEnabled, 480, 0.08);
  }

  function handleTileClick(index: number) {
    if (phase !== "playing") return;
    const kind = tiles[index];
    if (kind === "empty") {
      setCombo(0);
      return;
    }

    setTiles((prev) => {
      const copy = [...prev];
      copy[index] = "empty";
      return copy;
    });

    if (kind === "prod") {
      setScore((s) => Math.max(0, s - 2));
      setCombo(0);
      setWarning(t.playground.bug.prodWarn);
      playTone(soundEnabled, 180, 0.16, "sawtooth", 0.05);
      window.setTimeout(() => setWarning(null), 1100);
      return;
    }

    const nextCombo = combo + 1;
    const bonus = kind === "hot" ? 3 : 1;
    const comboExtra = nextCombo >= 5 ? 1 : 0;
    setCombo(nextCombo);
    setSquashed((c) => c + 1);
    setScore((s) => s + bonus + comboExtra);
    playTone(
      soundEnabled,
      kind === "hot" ? 780 : 520 + Math.min(nextCombo, 8) * 35,
      0.07,
      "triangle",
    );
  }

  const progress = (timeLeft / BUG_DURATION) * 100;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
      <div>
        {/* Stats bar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <StatChip label={t.playground.score} value={String(score)} />
            <StatChip
              label={t.playground.combo}
              value={combo > 1 ? `${combo}x` : "-"}
              highlight={combo >= 5}
            />
            <StatChip
              label={t.playground.timeLeft}
              value={`${timeLeft}s`}
              highlight={phase === "playing" && timeLeft <= 5}
            />
          </div>
          <StatChip
            icon={<Trophy size={12} />}
            label={t.playground.best}
            value={String(best)}
          />
        </div>

        {/* Time progress bar */}
        <div className="mb-5 h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
          <motion.div
            className="h-full bg-white"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3, ease: "linear" }}
          />
        </div>

        {/* 4x4 Grid */}
        <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
          {tiles.map((kind, idx) => (
            <motion.button
              key={idx}
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => handleTileClick(idx)}
              className={cn(
                "relative flex aspect-square items-center justify-center rounded-xl border font-mono text-[11px] font-semibold tracking-wider transition-colors duration-150 select-none sm:text-xs",
                kind === "empty" &&
                  "border-white/[0.07] bg-white/[0.02] hover:border-white/15",
                kind === "bug" &&
                  "border-white bg-white text-black shadow-[0_0_24px_rgba(255,255,255,0.28)]",
                kind === "hot" &&
                  "border-amber-300 bg-amber-300 text-black shadow-[0_0_24px_rgba(252,211,77,0.35)]",
                kind === "prod" &&
                  "border-rose-400/60 bg-rose-500/15 text-rose-300 hover:bg-rose-500/25",
              )}
              aria-label={kind}
            >
              <AnimatePresence mode="wait">
                {kind === "bug" && (
                  <motion.span
                    key="bug"
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 24 }}
                    className="flex flex-col items-center gap-1"
                  >
                    <Bug size={20} />
                    <span>{t.playground.bug.bugLabel}</span>
                  </motion.span>
                )}
                {kind === "hot" && (
                  <motion.span
                    key="hot"
                    initial={{ scale: 0.4, opacity: 0, rotate: -15 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 22 }}
                    className="flex flex-col items-center gap-1"
                  >
                    <Flame size={20} />
                    <span>+3 {t.playground.bug.bonusLabel}</span>
                  </motion.span>
                )}
                {kind === "prod" && (
                  <motion.span
                    key="prod"
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="flex flex-col items-center gap-1"
                  >
                    <ShieldAlert size={20} />
                    <span>{t.playground.bug.prodLabel}</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Side control panel */}
      <div className="flex flex-col justify-between gap-6 rounded-xl border border-white/[0.07] bg-white/[0.02] p-5">
        <div>
          <p className="font-mono text-[10px] tracking-[0.25em] text-muted uppercase">
            {t.playground.tabs.bug.label}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {phase === "finished"
              ? t.playground.bug.finished
              : t.playground.bug.idleHint}
          </p>

          <div className="mt-5 space-y-2.5 font-mono text-xs">
            <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-black/40 px-3 py-2">
              <span className="inline-flex items-center gap-2 text-foreground">
                <span className="h-2.5 w-2.5 rounded-sm bg-white" />
                {t.playground.bug.bugLabel}
              </span>
              <span className="text-muted">+1</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-black/40 px-3 py-2">
              <span className="inline-flex items-center gap-2 text-amber-300">
                <span className="h-2.5 w-2.5 rounded-sm bg-amber-300" />
                {t.playground.bug.bonusLabel}
              </span>
              <span className="text-muted">+3</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-black/40 px-3 py-2">
              <span className="inline-flex items-center gap-2 text-rose-300">
                <span className="h-2.5 w-2.5 rounded-sm bg-rose-400" />
                {t.playground.bug.prodLabel}
              </span>
              <span className="text-muted">-2</span>
            </div>
          </div>

          <AnimatePresence>
            {warning && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 rounded-lg border border-rose-400/30 bg-rose-500/10 px-3 py-2 font-mono text-[11px] text-rose-200"
              >
                {warning}
              </motion.p>
            )}
          </AnimatePresence>

          {phase === "finished" && (
            <div className="mt-4 rounded-xl border border-white/15 bg-white/[0.05] p-4 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-muted">{t.playground.score}</span>
                <span className="font-semibold text-white">{score}</span>
              </div>
              <div className="mt-1.5 flex justify-between">
                <span className="text-muted">{t.playground.bug.squashed}</span>
                <span className="text-white">{squashed}</span>
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={startGame}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          {phase === "idle" ? <Play size={16} /> : <RotateCcw size={16} />}
          {phase === "idle" ? t.playground.startGame : t.playground.playAgain}
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  2. REFLEX SPEED GAME                                               */
/* ------------------------------------------------------------------ */

type ReflexState = "idle" | "waiting" | "ready" | "early" | "result";

function ReflexGame({ soundEnabled }: { soundEnabled: boolean }) {
  const t = useT();
  const [state, setState] = useState<ReflexState>("idle");
  const [lastTime, setLastTime] = useState<number | null>(null);
  const [history, setHistory] = useState<number[]>([]);
  const [best, setBest] = useState<number | null>(null);
  const startRef = useRef<number>(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem("cxd_game_reflex_best");
    if (saved) setBest(Number(saved) || null);
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const beginRound = useCallback(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setState("waiting");
    const delay = 1300 + Math.random() * 2400;
    timerRef.current = window.setTimeout(() => {
      startRef.current = performance.now();
      setState("ready");
      playTone(soundEnabled, 740, 0.08, "sine", 0.06);
    }, delay);
  }, [soundEnabled]);

  function handlePadClick() {
    if (state === "idle" || state === "early" || state === "result") {
      beginRound();
      return;
    }
    if (state === "waiting") {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      setState("early");
      playTone(soundEnabled, 200, 0.14, "sawtooth", 0.04);
      return;
    }
    if (state === "ready") {
      const elapsed = Math.round(performance.now() - startRef.current);
      setLastTime(elapsed);
      setHistory((prev) => [...prev.slice(-4), elapsed]);
      setState("result");
      playTone(soundEnabled, 880, 0.1, "triangle");
      if (best === null || elapsed < best) {
        setBest(elapsed);
        window.localStorage.setItem("cxd_game_reflex_best", String(elapsed));
      }
    }
  }

  const average =
    history.length > 0
      ? Math.round(history.reduce((a, b) => a + b, 0) / history.length)
      : null;

  function getRank(ms: number) {
    if (ms < 190) return t.playground.reflex.rankLightning;
    if (ms < 250) return t.playground.reflex.rankFast;
    if (ms < 330) return t.playground.reflex.rankGood;
    return t.playground.reflex.rankChill;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <StatChip
            label={t.playground.round}
            value={String(history.length)}
          />
          <StatChip
            label={t.playground.reflex.avgLabel}
            value={average !== null ? `${average} ms` : "--"}
          />
        </div>
        <StatChip
          icon={<Trophy size={12} />}
          label={t.playground.best}
          value={best !== null ? `${best} ms` : "--"}
        />
      </div>

      <motion.button
        type="button"
        whileTap={{ scale: 0.99 }}
        onClick={handlePadClick}
        className={cn(
          "flex min-h-[260px] w-full flex-col items-center justify-center rounded-2xl border p-8 text-center transition-all duration-200 select-none sm:min-h-[300px]",
          state === "idle" &&
            "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.05]",
          state === "waiting" &&
            "border-amber-300/30 bg-amber-500/10 text-amber-100",
          state === "ready" &&
            "border-white bg-white text-black shadow-[0_0_60px_rgba(255,255,255,0.35)]",
          state === "early" &&
            "border-rose-400/40 bg-rose-500/10 text-rose-200",
          state === "result" &&
            "border-white/25 bg-white/[0.06] text-foreground hover:border-white/40",
        )}
      >
        <Zap
          size={36}
          className={cn(
            "mb-4",
            state === "ready" ? "text-black" : "text-white/80",
          )}
        />
        {state === "idle" && (
          <>
            <p className="font-display text-2xl font-bold sm:text-3xl">
              {t.playground.reflex.idleTitle}
            </p>
            <p className="mt-2 max-w-md text-sm text-muted">
              {t.playground.reflex.idleHint}
            </p>
          </>
        )}
        {state === "waiting" && (
          <>
            <p className="font-display text-2xl font-bold sm:text-3xl">
              {t.playground.reflex.waitTitle}
            </p>
            <p className="mt-2 text-sm opacity-80">
              {t.playground.reflex.waitHint}
            </p>
          </>
        )}
        {state === "ready" && (
          <>
            <p className="font-display text-3xl font-extrabold sm:text-4xl">
              {t.playground.reflex.goTitle}
            </p>
            <p className="mt-2 text-sm opacity-80">
              {t.playground.reflex.goHint}
            </p>
          </>
        )}
        {state === "early" && (
          <>
            <p className="font-display text-2xl font-bold sm:text-3xl">
              {t.playground.reflex.tooSoonTitle}
            </p>
            <p className="mt-2 text-sm opacity-80">
              {t.playground.reflex.tooSoonHint}
            </p>
          </>
        )}
        {state === "result" && lastTime !== null && (
          <>
            <p className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl">
              {lastTime}
              <span className="ml-1 font-mono text-xl font-normal text-muted">
                {t.playground.reflex.resultUnit}
              </span>
            </p>
            <p className="mt-3 font-mono text-xs tracking-wider text-white/90 uppercase">
              {getRank(lastTime)}
            </p>
            <p className="mt-2 text-xs text-muted">
              {t.playground.reflex.retryHint}
            </p>
          </>
        )}
      </motion.button>

      {history.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted">
          {history.map((ms, i) => (
            <span
              key={`${ms}-${i}`}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-foreground"
            >
              #{i + 1}: {ms}ms
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  3. MEMORY MATRIX GAME (3x3 glowing sequence)                       */
/* ------------------------------------------------------------------ */

const TILE_FREQS = [261, 293, 329, 349, 392, 440, 493, 523, 587];

function MemoryMatrixGame({ soundEnabled }: { soundEnabled: boolean }) {
  const t = useT();
  const [sequence, setSequence] = useState<number[]>([]);
  const [playerIndex, setPlayerIndex] = useState(0);
  const [activeTile, setActiveTile] = useState<number | null>(null);
  const [phase, setPhase] = useState<"idle" | "showing" | "input" | "wrong">(
    "idle",
  );
  const [level, setLevel] = useState(0);
  const [best, setBest] = useState(0);
  const [message, setMessage] = useState<string>("");
  const timeoutsRef = useRef<number[]>([]);

  useEffect(() => {
    const saved = window.localStorage.getItem("cxd_game_memory_best");
    if (saved) setBest(Number(saved) || 0);
    return () => {
      timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const clearTimers = () => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
  };

  const playSequence = useCallback(
    (seq: number[]) => {
      clearTimers();
      setPhase("showing");
      setMessage(t.playground.memory.watching);

      seq.forEach((tile, idx) => {
        const onId = window.setTimeout(() => {
          setActiveTile(tile);
          playTone(soundEnabled, TILE_FREQS[tile], 0.22, "sine", 0.05);
        }, 500 + idx * 620);

        const offId = window.setTimeout(() => {
          setActiveTile(null);
        }, 500 + idx * 620 + 360);

        timeoutsRef.current.push(onId, offId);
      });

      const doneId = window.setTimeout(() => {
        setPhase("input");
        setPlayerIndex(0);
        setMessage(t.playground.memory.yourTurn);
      }, 500 + seq.length * 620 + 120);

      timeoutsRef.current.push(doneId);
    },
    [soundEnabled, t.playground.memory.watching, t.playground.memory.yourTurn],
  );

  function startGame() {
    const first = Math.floor(Math.random() * 9);
    const nextSeq = [first];
    setSequence(nextSeq);
    setLevel(1);
    playSequence(nextSeq);
  }

  function handleTilePress(tile: number) {
    if (phase !== "input") return;
    setActiveTile(tile);
    playTone(soundEnabled, TILE_FREQS[tile], 0.16, "sine", 0.05);
    window.setTimeout(() => setActiveTile(null), 180);

    if (tile !== sequence[playerIndex]) {
      setPhase("wrong");
      setMessage(t.playground.memory.wrong);
      playTone(soundEnabled, 170, 0.22, "sawtooth", 0.05);
      return;
    }

    const nextIdx = playerIndex + 1;
    if (nextIdx >= sequence.length) {
      const completedLevel = sequence.length;
      if (completedLevel > best) {
        setBest(completedLevel);
        window.localStorage.setItem(
          "cxd_game_memory_best",
          String(completedLevel),
        );
      }
      setMessage(t.playground.memory.levelUp);
      const nextTile = Math.floor(Math.random() * 9);
      const nextSeq = [...sequence, nextTile];
      setSequence(nextSeq);
      setLevel(nextSeq.length);
      setPhase("showing");
      const id = window.setTimeout(() => playSequence(nextSeq), 650);
      timeoutsRef.current.push(id);
    } else {
      setPlayerIndex(nextIdx);
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,360px)_1fr] md:items-center">
      <div className="mx-auto grid w-full max-w-[340px] grid-cols-3 gap-3">
        {Array.from({ length: 9 }).map((_, idx) => {
          const isLit = activeTile === idx;
          return (
            <motion.button
              key={idx}
              type="button"
              whileTap={phase === "input" ? { scale: 0.92 } : undefined}
              onClick={() => handleTilePress(idx)}
              className={cn(
                "aspect-square rounded-xl border transition-all duration-150",
                isLit
                  ? "scale-[0.98] border-white bg-white shadow-[0_0_32px_rgba(255,255,255,0.55)]"
                  : phase === "input"
                    ? "border-white/15 bg-white/[0.04] hover:border-white/35 hover:bg-white/[0.09]"
                    : "border-white/[0.08] bg-white/[0.02]",
              )}
              aria-label={`Tile ${idx + 1}`}
            />
          );
        })}
      </div>

      <div className="space-y-5">
        <div className="flex flex-wrap gap-2">
          <StatChip
            label={t.playground.level}
            value={level > 0 ? String(level) : "-"}
          />
          <StatChip
            label={t.playground.memory.sequenceLength}
            value={sequence.length > 0 ? String(sequence.length) : "-"}
          />
          <StatChip
            icon={<Trophy size={12} />}
            label={t.playground.best}
            value={String(best)}
          />
        </div>

        <p className="text-sm leading-relaxed text-muted">
          {phase === "idle" ? t.playground.memory.idleHint : message}
        </p>

        <button
          type="button"
          onClick={startGame}
          className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-black transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          {phase === "idle" ? <Play size={16} /> : <RotateCcw size={16} />}
          {phase === "idle" ? t.playground.startGame : t.playground.playAgain}
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Shared Stat Chip                                                   */
/* ------------------------------------------------------------------ */

function StatChip({
  label,
  value,
  icon,
  highlight,
}: {
  label: string;
  value: string;
  icon?: React.ReactNode;
  highlight?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors",
        highlight
          ? "border-white/40 bg-white/15 text-white"
          : "border-white/[0.08] bg-white/[0.03] text-muted",
      )}
    >
      {icon}
      <span>{label}:</span>
      <span className="font-semibold text-foreground">{value}</span>
    </span>
  );
}

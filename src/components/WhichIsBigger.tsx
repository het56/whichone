import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Download,
  Flame,
  RotateCcw,
  Scale,
  Share2,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  X,
  Zap,
} from "lucide-react";
import { toBlob } from "html-to-image";

import {
  CATEGORIES,
  formatValue,
  getCategory,
  getRank,
  getWinner,
  nextRound,
  type Category,
  type Item,
  type Round,
} from "@/lib/bigger";
import { playSound } from "@/lib/sound";
import { cn } from "@/lib/utils";

type Phase = "intro" | "playing" | "over";

interface Answered {
  round: Round;
  pickedId: string;
}

// Stores the best SCORE (correct answers out of CATEGORIES.length).
// New key so older saved best-streak values are not mistaken for scores.
const BEST_KEY = "which-is-bigger-best-score";

function CountUp({ value, category }: { value: number; category: Category }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 700);
      setShown(value * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <>{formatValue(category, shown)}</>;
}

function IntroPreview() {
  return (
    <div className="relative mx-auto w-full max-w-md rotate-2 rounded-xl border-2 border-foreground bg-card p-4 shadow-brutal-lg sm:p-6">
      <div className="mb-4 flex items-center justify-between border-b-2 border-foreground pb-3 font-mono text-[10px] font-bold tracking-widest">
        <span>ROUND 001</span>
        <Scale className="h-4 w-4" />
      </div>
      <p className="font-display text-lg uppercase leading-tight sm:text-xl">Which costs more?</p>
      <div className="relative mt-4 grid grid-cols-2 gap-3">
        <div className="flex flex-col items-center rounded-md border-2 border-foreground bg-primary p-3 text-center">
          <span className="text-5xl" aria-hidden="true">📱</span>
          <span className="mt-2 font-display text-xs uppercase leading-tight">iPhone 18 Pro</span>
        </div>
        <div className="flex flex-col items-center rounded-md border-2 border-foreground bg-secondary p-3 text-center">
          <span className="text-5xl" aria-hidden="true">👜</span>
          <span className="mt-2 font-display text-xs uppercase leading-tight">Louis Vuitton purse</span>
        </div>
        <span className="sticker absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-card font-display text-xs">VS</span>
      </div>
      <div className="mt-4 font-mono text-[9px] uppercase text-muted-foreground">* 20 questions per game</div>
      <div className="sticker absolute -right-3 -top-5 rotate-6 rounded-full bg-accent px-4 py-2 font-display text-xs uppercase text-accent-foreground sm:-right-7">
        Tap one!
      </div>
      <Sparkles className="absolute -bottom-7 -left-6 h-12 w-12 animate-wiggle" />
    </div>
  );
}

export default function WhichIsBigger() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [round, setRound] = useState<Round | null>(null);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);
  const [runBest, setRunBest] = useState(0);
  const [best, setBest] = useState(0);
  const [isNewBest, setIsNewBest] = useState(false);
  const [history, setHistory] = useState<Answered[]>([]);
  const [soundOn, setSoundOn] = useState(true);
  const [shareNote, setShareNote] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const usedRef = useRef<Set<string>>(new Set());
  const bestRef = useRef(0);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stored = Number(window.localStorage.getItem(BEST_KEY) ?? 0);
    if (Number.isFinite(stored) && stored > 0) {
      bestRef.current = stored;
      setBest(stored);
    }
  }, []);

  const startGame = useCallback(() => {
    const first = nextRound(null, new Set());
    usedRef.current = first.used;
    setRound(first.round);
    setPickedId(null);
    setStreak(0);
    setRunBest(0);
    setHistory([]);
    setIsNewBest(false);
    setShareNote(null);
    setPhase("playing");
    playSound("start", soundOn);
  }, [soundOn]);

  const category = round ? getCategory(round.categoryId) : null;
  const winner = round ? getWinner(round) : null;
  const revealed = pickedId !== null;
  const wasCorrect = revealed && winner?.id === pickedId;

  const choose = (item: Item) => {
    if (!round || !winner || revealed) return;
    setPickedId(item.id);
    setHistory((current) => [...current, { round, pickedId: item.id }]);
    if (item.id === winner.id) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setRunBest((current) => Math.max(current, nextStreak));
      playSound("success", soundOn);
    } else {
      setStreak(0);
      playSound("wrong", soundOn);
    }
  };

  const advance = () => {
    if (!round || !winner) return;
    if (history.length >= CATEGORIES.length) {
      // Game finished: save the best SCORE (correct answers).
      const finalScore = history.filter((entry) => getWinner(entry.round).id === entry.pickedId).length;
      if (finalScore > bestRef.current) {
        bestRef.current = finalScore;
        window.localStorage.setItem(BEST_KEY, String(finalScore));
        setBest(finalScore);
        setIsNewBest(true);
      }
      setPhase("over");
      playSound("finish", soundOn);
      return;
    }
    const next = nextRound({ round, winner }, usedRef.current);
    usedRef.current = next.used;
    setRound(next.round);
    setPickedId(null);
    playSound("tap", soundOn);
  };

  const correctCount = history.filter((entry) => getWinner(entry.round).id === entry.pickedId).length;
  const rank = getRank(correctCount);

  const downloadImage = async () => {
    if (!cardRef.current || saving) return;
    setSaving(true);
    try {
      const blob = await toBlob(cardRef.current, { pixelRatio: 2 });
      if (!blob) throw new Error("No image");
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `which-is-bigger-score-${correctCount}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
      setShareNote("Image saved");
    } catch {
      setShareNote("Couldn't make the image. Try a screenshot!");
    } finally {
      setSaving(false);
    }
  };

  const share = async () => {
    const text = `I scored ${correctCount}/${CATEGORIES.length} on Which Is Bigger! Can you beat me?`;
    const url = window.location.href;
    const copyLink = async () => {
      try {
        await navigator.clipboard.writeText(`${text} ${url}`);
        setShareNote("Link copied");
      } catch {
        setShareNote(url);
      }
    };
    if (!navigator.share) return copyLink();
    try {
      await navigator.share({ title: "Which Is Bigger?", text, url });
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      await copyLink();
    }
  };

  return (
    <div className="paper-grid relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute left-[4%] top-32 hidden h-16 w-16 rotate-12 rounded-full border-2 border-foreground bg-secondary lg:block" />
      <div className="pointer-events-none absolute bottom-16 right-[5%] hidden rotate-12 border-2 border-foreground bg-primary px-4 py-2 font-mono text-xs font-bold lg:block">
        BIGGER? SMALLER?
      </div>

      <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-8 sm:py-6">
        <button type="button" onClick={() => setPhase("intro")} className="flex items-center gap-2 text-left" aria-label="Which Is Bigger home">
          <span className="flex h-10 w-10 items-center justify-center rounded-md border-2 border-foreground bg-primary shadow-brutal-sm">
            <Scale className="h-6 w-6" />
          </span>
          <span className="font-display text-sm uppercase leading-none sm:text-base">Which is<br />Bigger?</span>
        </button>
        <div className="flex items-center gap-3">
          {best > 0 && (
            <div className="flex items-center gap-2 font-mono text-xs font-bold">
              <Trophy className="h-4 w-4" /> BEST {best}/{CATEGORIES.length}
            </div>
          )}
          <button
            type="button"
            onClick={() => setSoundOn((current) => !current)}
            className="brutal-button flex h-10 w-10 items-center justify-center rounded-md bg-card"
            aria-label={soundOn ? "Turn sound off" : "Turn sound on"}
          >
            {soundOn ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-4 pb-8 pt-4 sm:px-8 sm:pb-12">
        {phase === "intro" && (
          <div className="grid items-center gap-12 py-4 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:py-10">
            <section className="relative">
              <div className="mb-5 inline-flex -rotate-2 items-center gap-2 rounded-full border-2 border-foreground bg-secondary px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-wider shadow-brutal-sm sm:text-xs">
                <BadgeCheck className="h-4 w-4" /> The higher-or-lower trivia game
              </div>
              <h1 className="font-display text-[3.5rem] uppercase leading-[0.88] tracking-[-0.055em] sm:text-8xl lg:text-[6.8rem]">
                Which<br />is<br /><span className="display-outline">bigger?</span>
              </h1>
              <p className="mt-6 max-w-lg text-base font-medium leading-relaxed sm:text-lg">
                Two things. One question. <strong>Tap the bigger one.</strong> Play all {CATEGORIES.length} questions in a random order. A wrong answer resets your streak, and you can keep playing.
              </p>
              <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={startGame}
                  className="brutal-button group flex w-full items-center justify-center gap-3 rounded-lg bg-accent px-7 py-4 font-display text-base uppercase text-accent-foreground sm:w-auto sm:text-lg"
                >
                  Start guessing
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </button>
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase text-muted-foreground">
                  <Zap className="h-4 w-4" /> No login. No download.
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10px] font-bold uppercase">
                <span className="flex items-center gap-2"><Flame className="h-4 w-4" /> Build a streak</span>
                <span className="flex items-center gap-2"><Share2 className="h-4 w-4" /> Share your rank</span>
              </div>
            </section>
            <section className="animate-drift px-2 pb-6 pt-2 sm:px-8 lg:px-0" aria-label="Example question">
              <IntroPreview />
            </section>
          </div>
        )}

        {phase === "playing" && round && category && winner && (
          <section className="mx-auto max-w-3xl py-2 sm:py-5">
            <div className="mb-4 grid grid-cols-3 gap-2 sm:gap-3">
              <div className="rounded-lg border-2 border-foreground bg-card px-3 py-2 shadow-brutal-sm sm:px-4">
                <div className="font-mono text-[9px] font-bold uppercase tracking-wider text-muted-foreground">Streak</div>
                <div className="flex items-center gap-1 font-display text-xl sm:text-2xl" data-testid="streak">
                  <Flame className="h-5 w-5" /> {streak}
                </div>
              </div>
              <div className="rounded-lg border-2 border-foreground bg-card px-3 py-2 text-center shadow-brutal-sm sm:px-4">
                <div className="font-mono text-[9px] font-bold uppercase tracking-wider text-muted-foreground">Best score</div>
                <div className="font-display text-xl sm:text-2xl">{best}/{CATEGORIES.length}</div>
              </div>
              <div className="min-w-0 rounded-lg border-2 border-foreground bg-primary px-3 py-2 text-right shadow-brutal-sm sm:px-4">
                <div className="font-mono text-[9px] font-bold uppercase tracking-wider">Topic</div>
                <div className="truncate font-display text-sm uppercase leading-7 sm:text-base">{category.label}</div>
              </div>
            </div>

            <div className={cn("relative overflow-hidden rounded-xl border-2 border-foreground bg-card shadow-brutal", revealed && !wasCorrect && "feedback-shake")}>
              <div className="flex items-center justify-between border-b-2 border-foreground bg-secondary px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-widest sm:text-[11px]">
                <span>Department of big things™</span>
                <span>Question {String(history.length + (revealed ? 0 : 1)).padStart(2, "0")} / {CATEGORIES.length}</span>
              </div>

              <div className="p-4 sm:p-7">
                <h2 className="font-display text-2xl uppercase leading-[1.05] sm:text-3xl">{category.question}</h2>

                <div className="relative mt-5 grid gap-4 sm:grid-cols-2">
                  {[round.a, round.b].map((item) => {
                    const isWinner = item.id === winner.id;
                    const isPicked = item.id === pickedId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={revealed}
                        onClick={() => choose(item)}
                        aria-label={`Pick ${item.name}`}
                        className={cn(
                          "brutal-button flex min-h-44 w-full animate-pop touch-manipulation flex-col items-center justify-center gap-1 rounded-xl p-4 text-center sm:min-h-64",
                          !revealed && "bg-background",
                          revealed && isWinner && "bg-success text-success-foreground",
                          revealed && !isWinner && isPicked && "bg-destructive text-destructive-foreground",
                          revealed && !isWinner && !isPicked && "bg-muted",
                        )}
                      >
                        <span className="text-6xl leading-none sm:text-7xl" aria-hidden="true">{item.emoji}</span>
                        <span className="mt-2 rounded-full border-2 border-current px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest">
                          {item.label ?? category.label}
                        </span>
                        <span className="font-display text-xl uppercase leading-tight sm:text-2xl">{item.name}</span>
                        <span className="min-h-7 font-mono text-base font-bold sm:text-lg">
                          {revealed ? <CountUp value={item.value} category={category} /> : "?"}
                        </span>
                      </button>
                    );
                  })}
                  <span className="sticker pointer-events-none absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary font-display text-sm">
                    VS
                  </span>
                </div>

                <div className="mt-5 min-h-28" aria-live="polite">
                  {revealed ? (
                    <div className="animate-pop">
                      <p className="flex items-start gap-2 text-sm font-bold sm:text-base">
                        <span className={cn("mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-foreground", wasCorrect ? "bg-success" : "bg-destructive text-destructive-foreground")}>
                          {wasCorrect ? <Check className="h-3 w-3" strokeWidth={4} /> : <X className="h-3 w-3" strokeWidth={4} />}
                        </span>
                        <span>
                          {wasCorrect ? "Correct! " : "Wrong! "}
                          Correct answer: {winner.name} — {formatValue(category, winner.value)}
                        </span>
                      </p>
                      <button
                        type="button"
                        onClick={advance}
                        className="brutal-button mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-4 font-display text-sm uppercase text-accent-foreground"
                      >
                        {history.length >= CATEGORIES.length ? "See results" : "Next question"} <ArrowRight className="h-5 w-5" />
                      </button>
                    </div>
                  ) : (
                    <p className="text-sm font-medium text-muted-foreground">Tap the one you think is bigger. Values are real-world approximations.</p>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {phase === "over" && (
          <section className="relative mx-auto max-w-2xl animate-pop py-4 sm:py-8">
            {correctCount >= 10 && (
              <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                {Array.from({ length: 18 }, (_, index) => (
                  <span
                    key={index}
                    className={cn("confetti-piece", index % 3 === 0 ? "bg-accent" : index % 3 === 1 ? "bg-primary" : "bg-secondary")}
                    style={{ left: `${(index * 37) % 100}%`, animationDelay: `${(index % 6) * 90}ms` }}
                  />
                ))}
              </div>
            )}

            {/* This padded block is what gets saved as the shareable image. */}
            <div ref={cardRef} className="paper-grid bg-background p-4 sm:p-6">
              <div className="rounded-xl border-2 border-foreground bg-card p-5 text-center shadow-brutal sm:p-8">
                <div className="flex items-center justify-center gap-2 font-display text-xs uppercase">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md border-2 border-foreground bg-primary"><Scale className="h-4 w-4" /></span>
                  Which is Bigger?
                </div>
                <div className="mt-5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">My score</div>
                <div className="font-display text-7xl leading-none sm:text-8xl" data-testid="final-score">
                  {correctCount}
                  <span className="text-4xl text-muted-foreground sm:text-5xl">/{CATEGORIES.length}</span>
                </div>
                <div className="mt-4 inline-flex -rotate-2 items-center gap-2 rounded-full border-2 border-foreground bg-primary px-4 py-2 font-display text-lg uppercase shadow-brutal-sm sm:text-2xl">
                  <Trophy className="h-5 w-5" /> {rank.title}
                </div>
                <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">{rank.message}</p>
                <div className="mt-5 rounded-lg border-2 border-foreground bg-accent py-3 font-display text-xl uppercase text-accent-foreground sm:text-2xl">Can you beat me?</div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg border-2 border-foreground bg-secondary p-3 text-center">
                <div className="font-mono text-[9px] font-bold uppercase">{isNewBest ? "New personal best!" : "Personal best"}</div>
                <div className="mt-1 font-display text-2xl">{best} / {CATEGORIES.length}</div>
              </div>
              <div className="rounded-lg border-2 border-foreground bg-secondary p-3 text-center">
                <div className="font-mono text-[9px] font-bold uppercase">Best streak this game</div>
                <div className="mt-1 font-display text-2xl">{runBest}</div>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <button type="button" onClick={startGame} className="brutal-button flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-4 font-display text-sm uppercase text-accent-foreground">
                <RotateCcw className="h-5 w-5" /> Play again
              </button>
              <button type="button" onClick={downloadImage} disabled={saving} className="brutal-button flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-4 font-display text-sm uppercase">
                <Download className="h-5 w-5" /> {saving ? "Saving…" : "Download image"}
              </button>
              <button type="button" onClick={share} className="brutal-button flex items-center justify-center gap-2 rounded-lg bg-card px-5 py-4 font-display text-sm uppercase">
                <Share2 className="h-5 w-5" /> Share
              </button>
            </div>
            <p className="mt-3 min-h-5 break-all text-center font-mono text-[10px] font-bold uppercase" role="status">{shareNote}</p>

            <div className="mt-4 rounded-xl border-2 border-foreground bg-card p-4 shadow-brutal-sm sm:p-6">
              <h2 className="font-display text-lg uppercase">Your questions</h2>
              <ol className="mt-3 space-y-3">
                {history.map((entry, index) => {
                  const entryCategory = getCategory(entry.round.categoryId);
                  const entryWinner = getWinner(entry.round);
                  const correct = entry.pickedId === entryWinner.id;
                  return (
                    <li key={index} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 border-t-2 border-dashed border-foreground/30 pt-3 first:border-t-0 first:pt-0">
                      <span className={cn("mt-0.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-foreground", correct ? "bg-success" : "bg-destructive text-destructive-foreground")}>
                        {correct ? <Check className="h-3.5 w-3.5" strokeWidth={4} /> : <X className="h-3.5 w-3.5" strokeWidth={4} />}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-bold">
                          {index + 1}. {entryCategory.question} {entry.round.a.emoji} {entry.round.a.name} vs {entry.round.b.emoji} {entry.round.b.name}
                        </div>
                        <div className="mt-0.5 font-mono text-xs text-muted-foreground">
                          Correct answer: {entryWinner.name} — {formatValue(entryCategory, entryWinner.value)}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
            <p className="mt-5 text-center font-mono text-[9px] uppercase leading-relaxed text-muted-foreground">Values are approximate. Your best score stays on this device.</p>
          </section>
        )}
      </main>

      <footer className="relative z-10 mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 pb-6 text-center font-mono text-[9px] font-bold uppercase tracking-wider text-muted-foreground sm:text-[10px]">
        <Scale className="h-4 w-4" /> Free to play · Made for curious humans
      </footer>
    </div>
  );
}

import { useEffect } from "react";
import { PUZZLES_PER_LEVEL } from "@/data/puzzles";
import { QuestionCard } from "@/components/game/QuestionCard";
import { GameSidebar } from "@/components/game/GameSidebar";
import { ProgressBar } from "@/components/game/ProgressBar";

const KEYS = ["a", "b", "c", "d"];

export function useGameShortcuts(puzzle, answered, onAnswer, onHint) {
  useEffect(() => {
    if (!puzzle || answered) return undefined;
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      const key = e.key.toLowerCase();
      if (key === "h") {
        onHint();
        return;
      }
      const idx = KEYS.includes(key) ? KEYS.indexOf(key) : Number(key) - 1;
      if (puzzle.options[idx] !== undefined) onAnswer(puzzle.options[idx]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [puzzle, answered, onAnswer, onHint]);
}

export const GameScreen = ({ pack, run, onAnswer, onHint, onNext, onHome, onRestart }) => {
  const puzzle = pack.puzzles[run.index];
  const result = run.answered[run.index];
  useGameShortcuts(puzzle, Boolean(result), onAnswer, onHint);
  if (!puzzle) return null;
  const level = Math.floor(run.index / PUZZLES_PER_LEVEL) + 1;
  return (
    <section className="screen active" data-testid="game-screen" aria-labelledby="question-title">
      <div className="game-topline">
        <button type="button" className="back-button" data-testid="back-home-button" onClick={onHome}>← Home</button>
        <div className="game-meta">
          <span className="meta-pill">Level <strong data-testid="level-number">{level}</strong></span>
          <span className="meta-pill">⭐ <strong data-testid="game-score">{run.score}</strong></span>
        </div>
      </div>
      <ProgressBar pack={pack} index={run.index} answeredCount={run.answeredCount} />
      <div className="game-layout">
        <QuestionCard
          key={`${pack.id}-${run.index}`}
          puzzle={puzzle}
          index={run.index}
          total={pack.puzzles.length}
          result={result}
          hintShown={Boolean(run.hints[run.index])}
          onAnswer={onAnswer}
          onHint={onHint}
          onNext={onNext}
        />
        <GameSidebar puzzles={pack.puzzles} answered={run.answered} onRestart={onRestart} />
      </div>
    </section>
  );
};

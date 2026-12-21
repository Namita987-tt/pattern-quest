import { useEffect } from "react";
import { PUZZLES, PUZZLES_PER_LEVEL } from "@/data/puzzles";
import { QuestionCard } from "@/components/game/QuestionCard";
import { GameSidebar } from "@/components/game/GameSidebar";
import { ProgressBar } from "@/components/game/ProgressBar";

const KEYS = ["a", "b", "c", "d"];

function useAnswerShortcuts(puzzle, answered, onAnswer) {
  useEffect(() => {
    if (!puzzle || answered) return undefined;
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      const key = e.key.toLowerCase();
      const idx = KEYS.includes(key) ? KEYS.indexOf(key) : Number(key) - 1;
      if (puzzle.options[idx] !== undefined) onAnswer(puzzle.options[idx]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [puzzle, answered, onAnswer]);
}

export const GameScreen = ({ state, onAnswer, onNext, onHome, onRestart }) => {
  const puzzle = PUZZLES[state.index];
  const result = state.answered[state.index];
  useAnswerShortcuts(puzzle, Boolean(result), onAnswer);
  if (!puzzle) return null;
  const level = Math.floor(state.index / PUZZLES_PER_LEVEL) + 1;

  return (
    <section className="screen active" data-testid="game-screen" aria-labelledby="question-title">
      <div className="game-topline">
        <button type="button" className="back-button" data-testid="back-home-button" onClick={onHome}>← Home</button>
        <div className="game-meta">
          <span className="meta-pill">Level <strong data-testid="level-number">{level}</strong></span>
          <span className="meta-pill">⭐ <strong data-testid="game-score">{state.score}</strong></span>
        </div>
      </div>
      <ProgressBar index={state.index} answeredCount={Object.keys(state.answered).length} />
      <div className="game-layout">
        <QuestionCard key={state.index} puzzle={puzzle} index={state.index} result={result} onAnswer={onAnswer} onNext={onNext} />
        <GameSidebar answered={state.answered} onRestart={onRestart} />
      </div>
    </section>
  );
};

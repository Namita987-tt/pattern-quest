import { useEffect, useRef } from "react";
import { PUZZLES, PUZZLES_PER_LEVEL, POINTS_PER_CORRECT } from "@/data/puzzles";

export const Feedback = ({ puzzle, index, result, onNext }) => {
  const panelRef = useRef(null);
  const nextRef = useRef(null);
  const isLast = index === PUZZLES.length - 1;
  const unlockedLevel = !isLast && (index + 1) % PUZZLES_PER_LEVEL === 0 ? (index + 1) / PUZZLES_PER_LEVEL + 1 : null;

  useEffect(() => {
    if (!result) return;
    nextRef.current?.focus({ preventScroll: true });
    panelRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [result]);

  const tone = result ? (result.isCorrect ? " visible correct" : " visible incorrect") : "";

  return (
    <div className={`feedback${tone}`} ref={panelRef} role="status" aria-live="polite" data-testid="feedback-panel">
      {result && (
        <>
          <p className="feedback-title" data-testid="feedback-title">
            {result.isCorrect ? `That's right! +${POINTS_PER_CORRECT} points 🎉` : "Not quite — here's the pattern"}
          </p>
          <p data-testid="feedback-explanation">{puzzle.explanation}</p>
          <div className="feedback-footer">
            <span className="feedback-points" data-testid="feedback-points">
              {result.isCorrect ? `+${POINTS_PER_CORRECT} points` : "You'll get the next one!"}
              {unlockedLevel && <span className="level-up" data-testid="level-up-note"> · Level {unlockedLevel} unlocked ⚡</span>}
            </span>
            <button type="button" ref={nextRef} className="button button-primary next-button" data-testid="next-puzzle-button" onClick={onNext}>
              {isLast ? "See results →" : "Next puzzle →"}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

import { useEffect, useRef } from "react";
import { pointsFor, unlockedLevelAt } from "@/data/packs";

export const Feedback = ({ puzzle, index, total, result, onNext, nextLabel, note }) => {
  const panelRef = useRef(null);
  const nextRef = useRef(null);
  const isLast = index === total - 1;
  const unlockedLevel = unlockedLevelAt(index, total);
  const points = pointsFor(result);
  const isDaily = note !== undefined;

  useEffect(() => {
    if (!result) return;
    nextRef.current?.focus({ preventScroll: true });
    panelRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [result]);

  const tone = result ? (result.isCorrect ? " visible correct" : " visible incorrect") : "";
  const correctTitle = isDaily ? "That's right! 🎉" : `That's right! +${points} points 🎉`;
  const pointsText = result?.isCorrect ? `+${points} points${result.usedHint ? " (hint used)" : ""}` : "You'll get the next one!";

  return (
    <div className={`feedback${tone}`} ref={panelRef} role="status" aria-live="polite" data-testid="feedback-panel">
      {result && (
        <>
          <p className="feedback-title" data-testid="feedback-title">
            {result.isCorrect ? correctTitle : "Not quite — here's the pattern"}
          </p>
          <p data-testid="feedback-explanation">{puzzle.explanation}</p>
          <div className="feedback-footer">
            <span className="feedback-points" data-testid="feedback-points">
              {isDaily ? note : pointsText}
              {unlockedLevel && <span className="level-up" data-testid="level-up-note"> · Level {unlockedLevel} unlocked ⚡</span>}
            </span>
            <button type="button" ref={nextRef} className="button button-primary next-button" data-testid="next-puzzle-button" onClick={onNext}>
              {nextLabel ?? (isLast ? "See results →" : "Next puzzle →")}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

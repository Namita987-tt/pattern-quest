import { useState } from "react";
import { PuzzleDisplay } from "@/components/game/PuzzleDisplay";
import { pointsFor } from "@/data/packs";

const ReviewItem = ({ puzzle, index, entry }) => {
  const correct = Boolean(entry?.isCorrect);
  return (
    <li className={`review-item ${correct ? "correct" : "incorrect"}`} data-testid={`review-item-${index}`}>
      <div className="review-head">
        <span className="review-status" aria-label={correct ? "Correct" : "Incorrect"}>{correct ? "✓" : "✕"}</span>
        <span className="review-number">Puzzle {index + 1}</span>
        <span>{puzzle.icon} {puzzle.category}</span>
        {entry?.usedHint && <span className="review-badge" data-testid={`review-hint-badge-${index}`}>💡 Hint used</span>}
        <span className="review-points">+{pointsFor(entry)}</span>
      </div>
      <h3 className="review-title">{puzzle.title}</h3>
      <PuzzleDisplay puzzle={puzzle} compact />
      <div className="review-answers">
        <span>Your answer: <strong className="review-yours" data-testid={`review-your-answer-${index}`}>{entry?.selected ?? "—"}</strong></span>
        {!correct && <span>Correct answer: <strong className="review-correct" data-testid={`review-correct-answer-${index}`}>{puzzle.answer}</strong></span>}
      </div>
      <p className="review-explanation">{puzzle.explanation}</p>
    </li>
  );
};

export const AnswerReview = ({ puzzles, answered }) => {
  const [onlyMissed, setOnlyMissed] = useState(false);
  const missed = puzzles.filter((_, i) => !answered[i]?.isCorrect).length;
  const items = puzzles.map((p, i) => ({ p, i })).filter(({ i }) => !onlyMissed || !answered[i]?.isCorrect);

  return (
    <section className="review" aria-labelledby="review-title" data-testid="answer-review">
      <div className="section-heading">
        <div>
          <h2 id="review-title">Answer review</h2>
          <p data-testid="review-summary">{missed === 0 ? "A perfect run! Every answer was correct." : `${puzzles.length - missed} correct, ${missed} to learn from. Read each explanation to crack the pattern next time.`}</p>
        </div>
        {missed > 0 && (
          <button type="button" className="review-toggle" aria-pressed={onlyMissed} data-testid="review-filter-button" onClick={() => setOnlyMissed((v) => !v)}>
            {onlyMissed ? "Show all" : "Show only missed"}
          </button>
        )}
      </div>
      <ol className="review-list">
        {items.map(({ p, i }) => <ReviewItem key={i} puzzle={p} index={i} entry={answered[i]} />)}
      </ol>
    </section>
  );
};

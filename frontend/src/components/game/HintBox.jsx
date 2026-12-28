import { HINT_POINTS, POINTS_PER_CORRECT } from "@/data/puzzles";

export const HintBox = ({ puzzle, revealed, answered, onReveal }) => {
  if (!puzzle.hint) return null;
  if (revealed) {
    return (
      <div className="hint-box" role="status" data-testid="hint-box">
        <span className="hint-icon" aria-hidden="true">💡</span>
        <p><strong>Hint:</strong> <span data-testid="hint-text">{puzzle.hint}</span></p>
      </div>
    );
  }
  if (answered) return null;
  return (
    <button type="button" className="hint-button" data-testid="hint-button" onClick={onReveal}>
      <span aria-hidden="true">💡</span> Show a hint
      <span className="hint-cost">· a right answer then earns {HINT_POINTS} pts, not {POINTS_PER_CORRECT}</span>
    </button>
  );
};

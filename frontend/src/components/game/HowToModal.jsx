import { useEffect, useRef } from "react";
import { POINTS_PER_CORRECT, HINT_POINTS } from "@/data/puzzles";
import { PACKS, levelCount } from "@/data/packs";

const MAIN = PACKS[0];

export const HowToModal = ({ open, onClose, onStart }) => {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="how-title"
      data-testid="how-to-modal"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal">
        <div className="modal-heading">
          <h2 id="how-title">How to play</h2>
          <button type="button" ref={closeRef} className="modal-close" aria-label="Close" data-testid="close-modal-button" onClick={onClose}>×</button>
        </div>
        <ol>
          <li>Read the puzzle and look for the pattern or clues.</li>
          <li>Choose one of the four answers. You get one try per puzzle.</li>
          <li>Earn {POINTS_PER_CORRECT} points for each correct answer. Stuck? Reveal a hint, and a correct answer then earns {HINT_POINTS} points.</li>
          <li>Complete all {MAIN.puzzles.length} puzzles across {levelCount(MAIN)} levels to finish the main quest and unlock themed puzzle packs. Your progress saves on this device.</li>
          <li>Come back every day for a fresh daily puzzle to grow your streak, and collect badges as you play.</li>
        </ol>
        <button type="button" className="button button-primary" data-testid="modal-start-button" onClick={onStart}>Got it — let's play!</button>
      </div>
    </div>
  );
};

import { PUZZLES } from "@/data/puzzles";

const verdict = (ratio) => {
  if (ratio >= 0.9) return { emoji: "🏆", title: "Brilliant work!", text: "You made it through every puzzle. Keep that curious mind going!" };
  if (ratio >= 0.6) return { emoji: "🌟", title: "Great thinking!", text: "You cracked most of the patterns. Play again and see if you can solve them all!" };
  return { emoji: "🌱", title: "Nice effort!", text: "Every explanation makes your brain a little stronger. Try again and beat your score!" };
};

export const CompleteScreen = ({ state, onPlayAgain, onHome }) => {
  const v = verdict(state.correct / PUZZLES.length);
  return (
    <section className="screen active" data-testid="complete-screen" aria-labelledby="complete-title">
      <div className="complete-wrap">
        <article className="complete-card">
          <div className="complete-emoji" aria-hidden="true">{v.emoji}</div>
          <span className="eyebrow">Quest complete</span>
          <h2 id="complete-title" data-testid="complete-title">{v.title}</h2>
          <p>{v.text}</p>
          <div className="result-stats">
            <div><strong data-testid="final-score">{state.score}</strong><span>points earned</span></div>
            <div><strong data-testid="final-correct">{`${state.correct} / ${PUZZLES.length}`}</strong><span>correct answers</span></div>
          </div>
          <div className="complete-actions">
            <button type="button" className="button button-primary" data-testid="play-again-button" onClick={onPlayAgain}>↻ Play again</button>
            <button type="button" className="button button-secondary" data-testid="complete-home-button" onClick={onHome}>Home</button>
          </div>
        </article>
      </div>
    </section>
  );
};

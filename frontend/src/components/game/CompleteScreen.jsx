import { PACKS, MAIN_PACK_ID } from "@/data/packs";
import { AnswerReview } from "@/components/game/AnswerReview";

const verdict = (ratio) => {
  if (ratio >= 0.9) return { emoji: "🏆", title: "Brilliant work!", text: "You made it through every puzzle. Keep that curious mind going!" };
  if (ratio >= 0.6) return { emoji: "🌟", title: "Great thinking!", text: "You cracked most of the patterns. Play again and see if you can solve them all!" };
  return { emoji: "🌱", title: "Nice effort!", text: "Every explanation makes your brain a little stronger. Try again and beat your score!" };
};

export const CompleteScreen = ({ pack, run, onPlayAgain, onPickPack, onHome }) => {
  const total = pack.puzzles.length;
  const v = verdict(run.correct / total);
  const others = PACKS.filter((p) => p.id !== pack.id);
  return (
    <section className="screen active" data-testid="complete-screen" aria-labelledby="complete-title">
      <div className="complete-wrap">
        <article className="complete-card">
          <div className="complete-emoji" aria-hidden="true">{v.emoji}</div>
          <span className="eyebrow" data-testid="complete-pack-name">{`${pack.name} complete`}</span>
          <h2 id="complete-title" data-testid="complete-title">{v.title}</h2>
          <p>{v.text}</p>
          {pack.id === MAIN_PACK_ID && (
            <p className="unlock-banner" data-testid="unlock-banner">🎁 Themed puzzle packs are unlocked! Try a new adventure below.</p>
          )}
          <div className="result-stats">
            <div><strong data-testid="final-score">{run.score}</strong><span>points earned</span></div>
            <div><strong data-testid="final-correct">{`${run.correct} / ${total}`}</strong><span>correct answers</span></div>
          </div>
          <div className="complete-actions">
            <button type="button" className="button button-primary" data-testid="play-again-button" onClick={onPlayAgain}>↻ Play again</button>
            <button type="button" className="button button-secondary" data-testid="complete-home-button" onClick={onHome}>Home</button>
          </div>
          <div className="pack-chips">
            <span className="pack-chips-label">Try another pack</span>
            {others.map((p) => (
              <button key={p.id} type="button" className="pack-chip" data-testid={`complete-pack-${p.id}`} onClick={() => onPickPack(p.id)}>
                {`${p.icon} ${p.name}`}
              </button>
            ))}
          </div>
        </article>
      </div>
      <AnswerReview puzzles={pack.puzzles} answered={run.answered} />
    </section>
  );
};

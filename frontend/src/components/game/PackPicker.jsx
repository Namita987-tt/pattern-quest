import { PACKS, MAIN_PACK_ID, levelCount } from "@/data/packs";

const statusText = (pack, answeredCount, locked, done, best) => {
  const total = pack.puzzles.length;
  if (locked) return "🔒 Finish the main quest to unlock";
  if (answeredCount > 0 && answeredCount < total) return `${answeredCount} / ${total} solved — continue`;
  if (done) return `${answeredCount === total ? `${total} / ${total} solved` : `${total} puzzles`} · Best ${best}`;
  return `${total} puzzles · ${levelCount(pack)} levels`;
};

const PackCard = ({ pack, answeredCount, done, best, locked, current, onPick }) => (
  <button
    type="button"
    className={`pack-card${current ? " current" : ""}`}
    disabled={locked}
    data-testid={`pack-card-${pack.id}`}
    aria-label={`${pack.name}${locked ? " (locked)" : ""}`}
    onClick={() => onPick(pack.id)}
  >
    <span className="pack-badges">
      {current && <span className="pack-badge">Now playing</span>}
      {done && <span className="pack-badge done">✓ Done</span>}
    </span>
    <span className="pack-icon" aria-hidden="true">{pack.icon}</span>
    <span className="pack-name">{pack.name}</span>
    <span className="pack-blurb">{pack.blurb}</span>
    <span className="pack-status" data-testid={`pack-status-${pack.id}`}>{statusText(pack, answeredCount, locked, done, best)}</span>
  </button>
);

export const PackPicker = ({ currentId, runs, completed, best, onPick }) => {
  const unlocked = completed[MAIN_PACK_ID];
  return (
    <section className="packs" aria-labelledby="packs-title" data-testid="pack-picker">
      <div className="section-heading">
        <div>
          <h2 id="packs-title">Puzzle packs</h2>
          <p>{unlocked ? "Pick a themed adventure. Each pack saves its own progress." : "Finish the main quest to unlock new themed packs."}</p>
        </div>
      </div>
      <div className="pack-grid">
        {PACKS.map((p) => (
          <PackCard
            key={p.id}
            pack={p}
            answeredCount={Object.keys(runs[p.id].answered).length}
            done={completed[p.id]}
            best={best[p.id]}
            locked={p.id !== MAIN_PACK_ID && !unlocked}
            current={p.id === currentId}
            onPick={onPick}
          />
        ))}
      </div>
    </section>
  );
};

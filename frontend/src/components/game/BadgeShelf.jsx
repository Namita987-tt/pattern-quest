import { BADGES } from "@/data/badges";
import { formatDay } from "@/lib/dailyPuzzle";

const BadgeCard = ({ badge, when }) => (
  <article className={`badge-card${when ? " earned" : ""}`} data-testid={`badge-${badge.id}`} data-earned={when ? "true" : "false"}>
    <span className="badge-icon" aria-hidden="true">{badge.icon}</span>
    <strong>{badge.name}</strong>
    <span className="badge-how">{badge.how}</span>
    <span className="badge-when">{when ? `Earned ${formatDay(when, { month: "short", day: "numeric" })}` : "🔒 Not yet"}</span>
  </article>
);

export const BadgeShelf = ({ earned }) => {
  const count = BADGES.filter((b) => earned[b.id]).length;
  return (
    <section className="badges" aria-labelledby="badges-title" data-testid="badge-shelf">
      <div className="section-heading">
        <div>
          <h2 id="badges-title">Your badges</h2>
          <p>Collect them by playing, learning and coming back each day.</p>
        </div>
        <span className="badge-count" data-testid="badge-count">{`${count} / ${BADGES.length} earned`}</span>
      </div>
      <div className="badge-grid">
        {BADGES.map((b) => <BadgeCard key={b.id} badge={b} when={earned[b.id]} />)}
      </div>
    </section>
  );
};

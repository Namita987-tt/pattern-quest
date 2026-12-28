import { CATEGORIES } from "@/data/puzzles";
import { MAIN_PACK_ID } from "@/data/packs";
import { HeroArt } from "@/components/game/HeroArt";
import { PackPicker } from "@/components/game/PackPicker";
import { DailyCard } from "@/components/game/DailyCard";
import { BadgeShelf } from "@/components/game/BadgeShelf";

const startLabel = (answeredCount, isComplete) => {
  if (isComplete) return "Play again";
  return answeredCount > 0 ? "Continue game" : "Start game";
};

export const HomeScreen = ({ pack, run, runs, completed, best, daily, earned, onStart, onHow, onOpenDaily }) => {
  const total = pack.puzzles.length;
  const isComplete = run.index >= total;
  const packsUnlocked = completed[MAIN_PACK_ID];
  return (
    <section className="screen active" data-testid="home-screen" aria-labelledby="home-title">
      <div className="hero">
        <div className="hero-content">
          <span className="eyebrow hero-eyebrow">Your brain's new playground</span>
          <h1 id="home-title">PATTERN <span>QUEST</span></h1>
          <p className="hero-tagline">Challenge your brain, one puzzle at a time.</p>
          <p className="hero-copy">Follow the clues, spot what comes next, and put your clever thinking to the test. Every puzzle is a little adventure for your brain.</p>
          <div className="hero-actions">
            <button type="button" className="button button-primary" data-testid="start-game-button" onClick={() => onStart()}>
              ▶ <span>{startLabel(run.answeredCount, isComplete)}</span>
            </button>
            <button type="button" className="button button-secondary" id="how-button" data-testid="how-to-play-button" onClick={onHow}>
              How to play <span aria-hidden="true">↗</span>
            </button>
          </div>
          <div className="hero-stats" aria-label="Your game progress">
            <div className="stat"><strong data-testid="home-score">{run.score}</strong><span>points earned</span></div>
            <div className="stat"><strong data-testid="home-progress">{`${run.answeredCount} / ${total}`}</strong><span>puzzles solved</span></div>
            {packsUnlocked
              ? <div className="stat"><strong data-testid="home-current-pack">{`${pack.icon} ${pack.name}`}</strong><span>current pack</span></div>
              : <div className="stat"><strong>{CATEGORIES.length}</strong><span>puzzle types</span></div>}
          </div>
        </div>
        <HeroArt />
      </div>
      <DailyCard daily={daily} onOpen={onOpenDaily} />
      <section className="categories" aria-labelledby="categories-title">
        <div className="section-heading">
          <div><h2 id="categories-title">A little bit of everything</h2><p>Four ways to give your brain a workout.</p></div>
        </div>
        <div className="category-grid">
          {CATEGORIES.map((c, i) => (
            <article className="category-card" key={c.name} data-testid={`category-card-${i}`}>
              <span className="category-icon">{c.icon}</span><strong>{c.name}</strong><span>{c.blurb}</span>
            </article>
          ))}
        </div>
      </section>
      <PackPicker currentId={pack.id} runs={runs} completed={completed} best={best} onPick={onStart} />
      <BadgeShelf earned={earned} />
    </section>
  );
};

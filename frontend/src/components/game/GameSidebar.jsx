import { CATEGORIES } from "@/data/puzzles";

const slug = (name) => name.toLowerCase().replace(/\s+/g, "-");

const CategoryRow = ({ category, puzzles, answered }) => {
  const indexes = puzzles.map((p, i) => (p.category === category.name ? i : -1)).filter((i) => i >= 0);
  const done = indexes.filter((i) => answered[i]).length;
  return (
    <div className="mini-row">
      <span className="mini-icon" aria-hidden="true">{category.icon}</span>
      <span className="mini-label">{category.name}</span>
      <span className="mini-count" data-testid={`category-progress-${slug(category.name)}`}>{`${done}/${indexes.length}`}</span>
    </div>
  );
};

export const GameSidebar = ({ puzzles, answered, onRestart }) => (
  <aside className="game-sidebar" aria-label="Game information">
    <div className="side-card">
      <h3 className="side-title">Puzzle journey</h3>
      <div className="mini-progress">
        {CATEGORIES.map((c) => <CategoryRow key={c.name} category={c} puzzles={puzzles} answered={answered} />)}
      </div>
    </div>
    <div className="side-card tip-card">
      <span className="tip-icon" aria-hidden="true">💡</span>
      <strong>Brain tip</strong><br />
      Look for what changes from one step to the next. The rule is your secret key.
      <span className="tip-shortcut">Shortcuts: A–D to answer, H for a hint, Enter for the next puzzle.</span>
    </div>
    <button type="button" className="button button-secondary restart-button" data-testid="restart-button" onClick={onRestart}>↻ Restart game</button>
  </aside>
);

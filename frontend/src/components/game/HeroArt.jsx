const TILES = ["2", "4", "6", "🔺", "🔵", "🔺", "🟣", "🟡", "?"];

export const HeroArt = () => (
  <div className="art-stage" aria-hidden="true">
    <div className="art-orbit" />
    <div className="puzzle-board">
      {TILES.map((t, i) => <div className="tile" key={i}>{t}</div>)}
    </div>
    <div className="float-chip chip-star">✨</div>
    <div className="float-chip chip-bolt">⚡</div>
    <div className="float-chip chip-spark">💡</div>
  </div>
);

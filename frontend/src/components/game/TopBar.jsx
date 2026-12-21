export const TopBar = ({ bestScore, onHome }) => (
  <header className="topbar">
    <a
      className="brand"
      href="/"
      data-testid="brand-home-link"
      aria-label="Pattern Quest home"
      onClick={(e) => { e.preventDefault(); onHome(); }}
    >
      <span className="brand-icon" aria-hidden="true">🧩</span>
      <span>PATTERN QUEST</span>
    </a>
    <span className="top-tagline">Think. Discover. Solve. Level Up.</span>
    <div className="top-score" aria-label="Your best score">
      <span>★</span> Best <strong data-testid="best-score">{bestScore}</strong>
    </div>
  </header>
);

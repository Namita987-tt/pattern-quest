import { Volume2, VolumeX } from "lucide-react";

export const TopBar = ({ bestScore, soundOn, onToggleSound, onHome }) => (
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
    <div className="top-actions">
      <button
        type="button"
        className="icon-button"
        data-testid="sound-toggle-button"
        aria-pressed={soundOn}
        aria-label={soundOn ? "Turn celebration sounds off" : "Turn celebration sounds on"}
        title={soundOn ? "Sound on" : "Sound off"}
        onClick={onToggleSound}
      >
        {soundOn ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
      </button>
      <div className="top-score" aria-label="Your best score">
        <span>★</span> Best <strong data-testid="best-score">{bestScore}</strong>
      </div>
    </div>
  </header>
);

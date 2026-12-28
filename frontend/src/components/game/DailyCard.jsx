import { useEffect, useState } from "react";
import { formatDay } from "@/lib/dailyPuzzle";

const untilMidnight = () => {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const mins = Math.max(1, Math.ceil((next - now) / 60000));
  const hours = Math.floor(mins / 60);
  return hours > 0 ? `${hours}h ${mins % 60}m` : `${mins}m`;
};

const messageFor = (puzzle, result) => {
  if (!result) return `Today's challenge: ${puzzle.category.toLowerCase()}. You get one try, so think it through!`;
  return result.isCorrect
    ? "You cracked today's puzzle! Come back tomorrow for a fresh one."
    : "Nice try! Read the explanation, then come back tomorrow for a fresh one.";
};

export const DailyCard = ({ daily, onOpen }) => {
  const { today, puzzle, result, streak, bestStreak } = daily;
  const [, setTick] = useState(0);

  useEffect(() => {
    if (!result) return undefined;
    const id = setInterval(() => setTick((t) => t + 1), 30000);
    return () => clearInterval(id);
  }, [result]);

  return (
    <section className="daily-card" aria-labelledby="daily-title" data-testid="daily-card">
      <div className="daily-main">
        <span className="daily-icon" aria-hidden="true">{result ? (result.isCorrect ? "✅" : "📘") : puzzle.icon}</span>
        <div>
          <span className="daily-kicker">Daily puzzle</span>
          <h2 id="daily-title" data-testid="daily-title">{formatDay(today, { weekday: "long", month: "long", day: "numeric" })}</h2>
          <p data-testid="daily-message">{messageFor(puzzle, result)}</p>
        </div>
      </div>
      <div className="daily-side">
        <div className="streak"><strong data-testid="daily-streak">{`🔥 ${streak}`}</strong><span>day streak</span></div>
        <div className="streak"><strong data-testid="daily-best-streak">{bestStreak}</strong><span>best streak</span></div>
        <button type="button" className="button button-primary" data-testid="daily-play-button" onClick={onOpen}>
          {result ? "See today's answer" : "Play today's puzzle"}
        </button>
        {result && <span className="daily-next" data-testid="daily-next-time">{`New puzzle in ${untilMidnight()}`}</span>}
      </div>
    </section>
  );
};

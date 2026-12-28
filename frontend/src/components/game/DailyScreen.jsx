import { QuestionCard } from "@/components/game/QuestionCard";
import { useGameShortcuts } from "@/components/game/GameScreen";
import { formatDay } from "@/lib/dailyPuzzle";

const noop = () => {};

export const DailyScreen = ({ daily, onAnswer, onHome }) => {
  const { today, puzzle, result, streak } = daily;
  useGameShortcuts(puzzle, Boolean(result), onAnswer, noop);
  const note = `🔥 ${streak}-day streak · a new puzzle arrives tomorrow`;

  return (
    <section className="screen active" data-testid="daily-screen" aria-labelledby="question-title">
      <div className="game-topline">
        <button type="button" className="back-button" data-testid="daily-back-home-button" onClick={onHome}>← Home</button>
        <div className="game-meta">
          <span className="meta-pill">🗓️ <strong data-testid="daily-date">{formatDay(today, { month: "short", day: "numeric" })}</strong></span>
          <span className="meta-pill">🔥 <strong data-testid="daily-screen-streak">{streak}</strong></span>
        </div>
      </div>
      <div className="daily-layout">
        <p className="daily-heading">Daily puzzle · one try · a fresh puzzle every day</p>
        <QuestionCard
          key={today}
          puzzle={puzzle}
          index={0}
          total={1}
          result={result}
          hintShown={false}
          onAnswer={onAnswer}
          onHint={noop}
          onNext={onHome}
          nextLabel="Back to home →"
          note={note}
        />
      </div>
    </section>
  );
};

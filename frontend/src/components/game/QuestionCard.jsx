import { PuzzleDisplay } from "@/components/game/PuzzleDisplay";
import { AnswerOptions } from "@/components/game/AnswerOptions";
import { Feedback } from "@/components/game/Feedback";
import { HintBox } from "@/components/game/HintBox";

export const QuestionCard = ({ puzzle, index, total, result, hintShown, onAnswer, onHint, onNext, nextLabel, note }) => (
  <article className="question-card" data-testid="question-card">
    <div className="question-kicker">
      <span aria-hidden="true">{puzzle.icon}</span>
      <span data-testid="question-category">{puzzle.category}</span>
    </div>
    <h2 id="question-title" data-testid="question-title">{puzzle.title}</h2>
    <p className="question-prompt" data-testid="question-prompt">{puzzle.prompt}</p>
    <PuzzleDisplay puzzle={puzzle} />
    <HintBox puzzle={puzzle} revealed={hintShown || Boolean(result?.usedHint)} answered={Boolean(result)} onReveal={onHint} />
    <AnswerOptions puzzle={puzzle} result={result} onAnswer={onAnswer} />
    <Feedback puzzle={puzzle} index={index} total={total} result={result} onNext={onNext} nextLabel={nextLabel} note={note} />
  </article>
);

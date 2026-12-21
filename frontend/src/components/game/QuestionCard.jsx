import { PuzzleDisplay } from "@/components/game/PuzzleDisplay";
import { AnswerOptions } from "@/components/game/AnswerOptions";
import { Feedback } from "@/components/game/Feedback";

export const QuestionCard = ({ puzzle, index, result, onAnswer, onNext }) => (
  <article className="question-card" data-testid="question-card">
    <div className="question-kicker">
      <span aria-hidden="true">{puzzle.icon}</span>
      <span data-testid="question-category">{puzzle.category}</span>
    </div>
    <h2 id="question-title" data-testid="question-title">{puzzle.title}</h2>
    <p className="question-prompt" data-testid="question-prompt">{puzzle.prompt}</p>
    <PuzzleDisplay puzzle={puzzle} />
    <AnswerOptions puzzle={puzzle} result={result} onAnswer={onAnswer} />
    <Feedback puzzle={puzzle} index={index} result={result} onNext={onNext} />
  </article>
);

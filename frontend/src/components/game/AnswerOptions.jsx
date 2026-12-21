import { useEffect, useRef } from "react";

const optionClass = (option, puzzle, result) => {
  if (!result) return "answer-option";
  if (option === puzzle.answer) return "answer-option correct";
  if (option === result.selected) return "answer-option incorrect";
  return "answer-option";
};

export const AnswerOptions = ({ puzzle, result, onAnswer }) => {
  const firstRef = useRef(null);

  useEffect(() => {
    if (!result) firstRef.current?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="options" role="group" aria-label="Answer choices">
      {puzzle.options.map((option, i) => {
        const letter = String.fromCharCode(65 + i);
        return (
          <button
            key={option}
            ref={i === 0 ? firstRef : null}
            type="button"
            className={optionClass(option, puzzle, result)}
            data-testid={`answer-option-${letter.toLowerCase()}`}
            aria-label={`Option ${letter}: ${option}`}
            disabled={Boolean(result)}
            onClick={() => onAnswer(option)}
          >
            <span className="option-letter">{letter}</span>
            <span className={`option-text${puzzle.kind === "shape" ? " shape" : ""}`}>{option}</span>
          </button>
        );
      })}
    </div>
  );
};

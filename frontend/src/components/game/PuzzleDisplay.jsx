const Item = ({ value, shape }) => (
  <span
    className={`sequence-item${shape ? " shape" : ""}${value === "?" ? " missing" : ""}`}
    aria-label={value === "?" ? "missing" : undefined}
  >
    {value}
  </span>
);

const toRows = (items) => [items.slice(0, 3), items.slice(3, 6), items.slice(6, 9)];

export const PuzzleDisplay = ({ puzzle }) => {
  if (puzzle.kind === "logic") {
    return <div className="sequence clue" data-testid="puzzle-display">{puzzle.statement}</div>;
  }
  if (puzzle.kind === "grid") {
    return (
      <div className="sequence grid" data-testid="puzzle-display" aria-label="Number grid">
        {toRows(puzzle.sequence).map((row, r) => (
          <div className="grid-row" key={r} role="group" aria-label={`Row ${r + 1}`}>
            {row.map((v, i) => <Item key={i} value={v} />)}
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="sequence" data-testid="puzzle-display" aria-label="Puzzle">
      {puzzle.sequence.map((v, i) => <Item key={i} value={v} shape={puzzle.kind === "shape"} />)}
    </div>
  );
};

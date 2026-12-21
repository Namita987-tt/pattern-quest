export const ProgressBar = ({ pack, index, answeredCount }) => {
  const total = pack.puzzles.length;
  const percent = Math.round((answeredCount / total) * 100);
  return (
    <div className="progress-wrap">
      <div className="progress-labels">
        <span>
          <span className="progress-pack" data-testid="progress-pack">{`${pack.icon} ${pack.name}`}</span>
          <span aria-hidden="true"> · </span>
          <span data-testid="progress-text">{`Puzzle ${index + 1} of ${total}`}</span>
        </span>
        <span data-testid="progress-percent">{`${percent}%`}</span>
      </div>
      <div className="progress-track" role="progressbar" aria-label="Game progress" aria-valuemin={0} aria-valuemax={total} aria-valuenow={answeredCount}>
        <div className="progress-fill" data-testid="progress-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
};

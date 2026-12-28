import { useEffect } from "react";
import { BADGES } from "@/data/badges";

export const BadgeToast = ({ ids, onDismiss }) => {
  useEffect(() => {
    if (ids.length === 0) return undefined;
    const timer = setTimeout(onDismiss, 4500);
    return () => clearTimeout(timer);
  }, [ids, onDismiss]);

  if (ids.length === 0) return null;
  const list = BADGES.filter((b) => ids.includes(b.id));

  return (
    <div className="badge-toast" role="status" aria-live="polite" data-testid="badge-toast">
      <span className="badge-toast-icons" aria-hidden="true">{list.map((b) => b.icon).join(" ")}</span>
      <div>
        <strong>{list.length === 1 ? "Badge earned!" : `${list.length} badges earned!`}</strong>
        <span data-testid="badge-toast-names">{list.map((b) => b.name).join(", ")}</span>
      </div>
      <button type="button" className="modal-close" aria-label="Dismiss" data-testid="badge-toast-close" onClick={onDismiss}>×</button>
    </div>
  );
};

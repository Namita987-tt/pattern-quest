import { useCallback, useEffect, useState } from "react";
import { BADGES } from "@/data/badges";
import { dateKey, isDateKey } from "@/lib/dailyPuzzle";

const KEY = "patternQuest.badges";

const readEarned = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (!saved || typeof saved !== "object") return {};
    return Object.fromEntries(BADGES.filter((b) => isDateKey(saved[b.id])).map((b) => [b.id, saved[b.id]]));
  } catch (error) {
    console.warn("Badges could not be read.", error);
    return {};
  }
};

export function useBadges(gameState, dailyHistory, bestStreak) {
  const [earned, setEarned] = useState(readEarned);
  const [fresh, setFresh] = useState([]);

  useEffect(() => {
    const ctx = { state: gameState, dailyHistory, bestStreak };
    const newly = BADGES.filter((b) => !earned[b.id] && b.check(ctx)).map((b) => b.id);
    if (newly.length === 0) return;
    const stamp = dateKey();
    setEarned((e) => ({ ...e, ...Object.fromEntries(newly.map((id) => [id, stamp])) }));
    setFresh(newly);
  }, [gameState, dailyHistory, bestStreak, earned]);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(earned));
    } catch (error) {
      console.warn("Badges could not be saved.", error);
    }
  }, [earned]);

  const dismiss = useCallback(() => setFresh([]), []);
  return { earned, fresh, dismiss };
}

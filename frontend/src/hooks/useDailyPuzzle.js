import { useCallback, useEffect, useMemo, useState } from "react";
import { dateKey, previousKey, isDateKey, generateDailyPuzzle } from "@/lib/dailyPuzzle";

const KEY = "patternQuest.daily";
const HISTORY_LIMIT = 60;

const fresh = () => ({ streak: 0, bestStreak: 0, lastPlayed: null, history: {} });
const count = (v) => (Number.isInteger(v) && v >= 0 ? v : 0);

function readDaily() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (!saved || typeof saved !== "object") return fresh();
    const source = saved.history && typeof saved.history === "object" ? saved.history : {};
    const history = {};
    Object.entries(source).forEach(([k, v]) => {
      if (isDateKey(k) && v && typeof v.selected === "string" && typeof v.isCorrect === "boolean") {
        history[k] = { selected: v.selected, isCorrect: v.isCorrect };
      }
    });
    const streak = count(saved.streak);
    return { streak, bestStreak: Math.max(count(saved.bestStreak), streak), lastPlayed: isDateKey(saved.lastPlayed) ? saved.lastPlayed : null, history };
  } catch (error) {
    console.warn("Daily puzzle progress could not be read.", error);
    return fresh();
  }
}

const trim = (history) => Object.fromEntries(
  Object.entries(history).sort(([a], [b]) => (a < b ? 1 : -1)).slice(0, HISTORY_LIMIT),
);

export function useDailyPuzzle() {
  const [today, setToday] = useState(dateKey);
  const [daily, setDaily] = useState(readDaily);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(daily));
    } catch (error) {
      console.warn("Daily puzzle progress could not be saved.", error);
    }
  }, [daily]);

  useEffect(() => {
    const refresh = () => setToday(dateKey());
    const onStorage = (e) => { if (e.key === KEY) setDaily(readDaily()); };
    const timer = setInterval(refresh, 60000);
    window.addEventListener("focus", refresh);
    window.addEventListener("storage", onStorage);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", refresh);
      window.removeEventListener("storage", onStorage);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  const puzzle = useMemo(() => generateDailyPuzzle(today), [today]);
  const entry = daily.history[today];
  const result = entry && puzzle.options.includes(entry.selected)
    ? { selected: entry.selected, isCorrect: entry.selected === puzzle.answer }
    : undefined;
  const streak = daily.lastPlayed === today || daily.lastPlayed === previousKey(today) ? daily.streak : 0;

  const answer = useCallback((selected) => setDaily((d) => {
    if (d.history[today] || !puzzle.options.includes(selected)) return d;
    let nextStreak = 1;
    if (d.lastPlayed === today) nextStreak = Math.max(d.streak, 1);
    else if (d.lastPlayed === previousKey(today)) nextStreak = d.streak + 1;
    return {
      streak: nextStreak,
      bestStreak: Math.max(d.bestStreak, nextStreak),
      lastPlayed: today,
      history: trim({ ...d.history, [today]: { selected, isCorrect: selected === puzzle.answer } }),
    };
  }), [today, puzzle]);

  return { today, puzzle, result, streak, bestStreak: daily.bestStreak, history: daily.history, answer };
}

import { useCallback, useEffect, useState } from "react";
import { PUZZLES, POINTS_PER_CORRECT } from "@/data/puzzles";

const STORAGE_KEY = "patternQuest.v2";
const LEGACY_KEY = "patternQuest.v1";

const freshState = (bestScore = 0) => ({ index: 0, score: 0, bestScore, correct: 0, answered: {} });

function readAnswered(raw) {
  const answered = {};
  if (!raw || typeof raw !== "object") return answered;
  for (let i = 0; i < PUZZLES.length; i += 1) {
    const entry = raw[i];
    if (!entry || !PUZZLES[i].options.includes(entry.selected)) break;
    answered[i] = { selected: entry.selected, isCorrect: entry.selected === PUZZLES[i].answer };
  }
  return answered;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_KEY);
    const saved = JSON.parse(raw || "null");
    if (!saved || typeof saved !== "object") return freshState();
    const answered = readAnswered(saved.answered);
    const count = Object.keys(answered).length;
    const correct = Object.values(answered).filter((a) => a.isCorrect).length;
    const score = correct * POINTS_PER_CORRECT;
    const index = saved.index === count - 1 ? count - 1 : count;
    const savedBest = Number.isInteger(saved.bestScore) && saved.bestScore >= 0 ? saved.bestScore : 0;
    return { index, score, bestScore: Math.max(savedBest, score), correct, answered };
  } catch (error) {
    console.warn("Saved game progress could not be read; starting a fresh game.", error);
    return freshState();
  }
}

export function useGameState() {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.warn("Game progress could not be saved in this browser.", error);
    }
  }, [state]);

  useEffect(() => {
    const onStorage = (e) => { if (e.key === STORAGE_KEY) setState(loadState()); };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const answer = useCallback((selected) => setState((s) => {
    const puzzle = PUZZLES[s.index];
    if (!puzzle || s.answered[s.index]) return s;
    const isCorrect = selected === puzzle.answer;
    const score = s.score + (isCorrect ? POINTS_PER_CORRECT : 0);
    return {
      ...s,
      score,
      correct: s.correct + (isCorrect ? 1 : 0),
      bestScore: Math.max(s.bestScore, score),
      answered: { ...s.answered, [s.index]: { selected, isCorrect } },
    };
  }), []);

  const next = useCallback(() => setState((s) => (s.answered[s.index] ? { ...s, index: s.index + 1 } : s)), []);
  const restart = useCallback(() => setState((s) => freshState(s.bestScore)), []);

  return { state, answer, next, restart };
}

import { useCallback, useEffect, useState } from "react";
import { PACKS, MAIN_PACK_ID, getPack, pointsFor } from "@/data/packs";

const STORAGE_KEY = "patternQuest.v3";
const LEGACY_KEYS = ["patternQuest.v2", "patternQuest.v1"];

const freshRun = () => ({ index: 0, answered: {}, hints: {} });

const isObject = (v) => Boolean(v) && typeof v === "object";

const scoreOf = (run) => Object.values(run.answered).reduce((sum, e) => sum + pointsFor(e), 0);

function readRun(raw, puzzles) {
  const source = isObject(raw) && isObject(raw.answered) ? raw.answered : {};
  const answered = {};
  for (let i = 0; i < puzzles.length; i += 1) {
    const entry = source[i];
    if (!isObject(entry) || !puzzles[i].options.includes(entry.selected)) break;
    answered[i] = { selected: entry.selected, isCorrect: entry.selected === puzzles[i].answer, usedHint: entry.usedHint === true };
  }
  const count = Object.keys(answered).length;
  const index = raw?.index === count - 1 ? count - 1 : count;
  const hints = raw?.hints?.[index] === true && !answered[index] ? { [index]: true } : {};
  return { index, answered, hints };
}

function normalize(saved) {
  const runs = {};
  const best = {};
  const completed = {};
  PACKS.forEach(({ id, puzzles }) => {
    runs[id] = readRun(saved.runs?.[id], puzzles);
    const savedBest = saved.best?.[id];
    best[id] = Math.max(Number.isInteger(savedBest) && savedBest >= 0 ? savedBest : 0, scoreOf(runs[id]));
    completed[id] = saved.completed?.[id] === true || Object.keys(runs[id].answered).length === puzzles.length;
  });
  const canUse = getPack(saved.pack) && (saved.pack === MAIN_PACK_ID || completed[MAIN_PACK_ID]);
  return { pack: canUse ? saved.pack : MAIN_PACK_ID, runs, best, completed };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (isObject(saved)) return normalize(saved);
    const legacies = LEGACY_KEYS.map((k) => JSON.parse(localStorage.getItem(k) || "null")).filter(isObject);
    const progressOf = (save) => Object.keys(readRun(save, getPack(MAIN_PACK_ID).puzzles).answered).length;
    const legacy = legacies.sort((a, b) => progressOf(b) - progressOf(a))[0];
    if (legacy) {
      const bestScore = Math.max(0, ...legacies.map((l) => (Number.isInteger(l.bestScore) ? l.bestScore : 0)));
      return normalize({ runs: { [MAIN_PACK_ID]: legacy }, best: { [MAIN_PACK_ID]: bestScore } });
    }
  } catch (error) {
    console.warn("Saved game progress could not be read; starting a fresh game.", error);
  }
  return normalize({});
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

  const updateRun = useCallback((fn) => setState((s) => {
    const { puzzles } = getPack(s.pack);
    const run = s.runs[s.pack];
    const nextRun = fn(run, puzzles);
    if (nextRun === run) return s;
    return {
      ...s,
      runs: { ...s.runs, [s.pack]: nextRun },
      best: { ...s.best, [s.pack]: Math.max(s.best[s.pack], scoreOf(nextRun)) },
      completed: { ...s.completed, [s.pack]: s.completed[s.pack] || Object.keys(nextRun.answered).length === puzzles.length },
    };
  }), []);

  const answer = useCallback((selected) => updateRun((run, puzzles) => {
    const puzzle = puzzles[run.index];
    if (!puzzle || run.answered[run.index]) return run;
    const entry = { selected, isCorrect: selected === puzzle.answer, usedHint: Boolean(run.hints[run.index]) };
    return { ...run, answered: { ...run.answered, [run.index]: entry } };
  }), [updateRun]);

  const revealHint = useCallback(() => updateRun((run, puzzles) => (
    !puzzles[run.index] || run.answered[run.index] || run.hints[run.index] ? run : { ...run, hints: { [run.index]: true } }
  )), [updateRun]);

  const next = useCallback(() => updateRun((run) => (
    run.answered[run.index] ? { ...run, index: run.index + 1, hints: {} } : run
  )), [updateRun]);

  const restart = useCallback(() => updateRun(() => freshRun()), [updateRun]);

  const start = useCallback((packId) => setState((s) => {
    const id = packId ?? s.pack;
    const pack = getPack(id);
    if (!pack || (id !== MAIN_PACK_ID && !s.completed[MAIN_PACK_ID])) return s;
    const finished = s.runs[id].index >= pack.puzzles.length;
    return { ...s, pack: id, runs: finished ? { ...s.runs, [id]: freshRun() } : s.runs };
  }), []);

  const pack = getPack(state.pack);
  const current = state.runs[state.pack];
  const run = {
    ...current,
    score: scoreOf(current),
    correct: Object.values(current.answered).filter((e) => e.isCorrect).length,
    answeredCount: Object.keys(current.answered).length,
  };

  return { state, pack, run, bestScore: state.best[state.pack], answer, revealHint, next, restart, start };
}

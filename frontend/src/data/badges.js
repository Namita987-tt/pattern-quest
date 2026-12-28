import { PACKS, MAIN_PACK_ID } from "@/data/packs";
import { PUZZLES_PER_LEVEL } from "@/data/puzzles";

const entriesOf = (state) => PACKS.flatMap((p) => Object.values(state.runs[p.id].answered));

const finishedLevels = (state) => PACKS.flatMap((p) => {
  const { answered } = state.runs[p.id];
  const levels = [];
  for (let start = 0; start + PUZZLES_PER_LEVEL <= p.puzzles.length; start += PUZZLES_PER_LEVEL) {
    const level = Array.from({ length: PUZZLES_PER_LEVEL }, (_, k) => answered[start + k]);
    if (level.every(Boolean)) levels.push(level);
  }
  return levels;
});

const flawlessPack = (state) => PACKS.some((p) => {
  const entries = Object.values(state.runs[p.id].answered);
  return entries.length === p.puzzles.length && entries.every((e) => e.isCorrect);
});

const solvedDaily = (history) => Object.values(history).some((e) => e.isCorrect);

export const BADGES = [
  { id: "first-spark", icon: "🌱", name: "First spark", how: "Get your first answer right", check: ({ state, dailyHistory }) => entriesOf(state).some((e) => e.isCorrect) || solvedDaily(dailyHistory) },
  { id: "no-hints", icon: "🧠", name: "No hints used", how: "Finish a level without using any hints", check: ({ state }) => finishedLevels(state).some((l) => l.every((e) => !e.usedHint)) },
  { id: "perfect-level", icon: "🎯", name: "Perfect level", how: "Get all 4 puzzles in a level right", check: ({ state }) => finishedLevels(state).some((l) => l.every((e) => e.isCorrect)) },
  { id: "clever-helper", icon: "💡", name: "Clever helper", how: "Use a hint and still get the answer right", check: ({ state }) => entriesOf(state).some((e) => e.usedHint && e.isCorrect) },
  { id: "quest-champion", icon: "🏆", name: "Quest champion", how: "Finish the main quest", check: ({ state }) => state.completed[MAIN_PACK_ID] },
  { id: "flawless", icon: "💎", name: "Flawless", how: "Finish a whole pack with every answer right", check: ({ state }) => flawlessPack(state) },
  { id: "explorer", icon: "🧭", name: "Explorer", how: "Finish a themed puzzle pack", check: ({ state }) => PACKS.some((p) => p.id !== MAIN_PACK_ID && state.completed[p.id]) },
  { id: "pack-collector", icon: "🌟", name: "Pack collector", how: "Finish every puzzle pack", check: ({ state }) => PACKS.every((p) => state.completed[p.id]) },
  { id: "daily-thinker", icon: "🗓️", name: "Daily thinker", how: "Solve your first daily puzzle", check: ({ dailyHistory }) => solvedDaily(dailyHistory) },
  { id: "on-fire", icon: "🔥", name: "On fire", how: "Play the daily puzzle 3 days in a row", check: ({ bestStreak }) => bestStreak >= 3 },
  { id: "week-warrior", icon: "⚡", name: "Week warrior", how: "Play the daily puzzle 7 days in a row", check: ({ bestStreak }) => bestStreak >= 7 },
];

import { PUZZLES, PUZZLES_PER_LEVEL, POINTS_PER_CORRECT, HINT_POINTS } from "@/data/puzzles";
import { SPACE_PUZZLES, OCEAN_PUZZLES } from "@/data/themedPuzzles";

export const MAIN_PACK_ID = "main";

export const PACKS = [
  { id: MAIN_PACK_ID, name: "Main Quest", icon: "🧩", blurb: "The original brain-training adventure", puzzles: PUZZLES },
  { id: "space", name: "Space Explorer", icon: "🚀", blurb: "Rockets, moon phases and star maps", puzzles: SPACE_PUZZLES },
  { id: "ocean", name: "Ocean Adventure", icon: "🌊", blurb: "Divers, tide pools and sea creatures", puzzles: OCEAN_PUZZLES },
];

export const getPack = (id) => PACKS.find((p) => p.id === id);

export const levelCount = (pack) => Math.ceil(pack.puzzles.length / PUZZLES_PER_LEVEL);

export const unlockedLevelAt = (index, total) => (
  index < total - 1 && (index + 1) % PUZZLES_PER_LEVEL === 0 ? (index + 1) / PUZZLES_PER_LEVEL + 1 : null
);

export const pointsFor = (entry) => {
  if (!entry?.isCorrect) return 0;
  return entry.usedHint ? HINT_POINTS : POINTS_PER_CORRECT;
};

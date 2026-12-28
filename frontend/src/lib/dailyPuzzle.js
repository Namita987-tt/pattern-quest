import { NUM, SHAPE, LOGIC, GRID, NOT_SURE } from "@/data/puzzles";

const DAY_MS = 86400000;
const pad = (n) => String(n).padStart(2, "0");

export const dateKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const isDateKey = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v);

const toUTC = (key) => {
  const [y, m, d] = key.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
};
const fromUTC = (ms) => {
  const t = new Date(ms);
  return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`;
};
export const previousKey = (key) => fromUTC(toUTC(key) - DAY_MS);
const dayNumber = (key) => Math.round(toUTC(key) / DAY_MS);

export const formatDay = (key, options) => {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, options);
};

function makeRng(key) {
  let seed = 2166136261;
  for (const ch of key) seed = Math.imul(seed ^ ch.charCodeAt(0), 16777619) >>> 0;
  return () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const int = (rng, min, max) => min + Math.floor(rng() * (max - min + 1));
const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
const shuffle = (rng, arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

function numberOptions(rng, answer, candidates) {
  const others = [];
  const add = (n) => {
    if (Number.isInteger(n) && n > 0 && n !== answer && !others.includes(n) && others.length < 3) others.push(n);
  };
  candidates.forEach(add);
  for (let k = 1; others.length < 3; k += 1) {
    add(answer + k);
    add(answer - k);
  }
  return shuffle(rng, [answer, ...others]).map(String);
}

function stepSequence(rng) {
  const d = int(rng, 2, 9);
  const down = rng() < 0.3;
  const a = down ? 4 * d + int(rng, 1, 25) : int(rng, 1, 20);
  const s = [0, 1, 2, 3].map((i) => (down ? a - i * d : a + i * d));
  const answer = down ? a - 4 * d : a + 4 * d;
  return {
    ...NUM,
    prompt: down ? "The numbers drop by the same amount each time." : "Each number grows by the same amount. Find the step.",
    sequence: [...s.map(String), "?"],
    options: numberOptions(rng, answer, [down ? answer - d : answer + d, answer + 1, answer - 1]),
    answer: String(answer),
    explanation: `Each number is ${d} ${down ? "less" : "more"} than the one before: ${s.join(", ")}, and ${s[3]} ${down ? "−" : "+"} ${d} = ${answer}.`,
  };
}

function timesSequence(rng) {
  const r = pick(rng, [2, 3]);
  const a = int(rng, 1, r === 2 ? 6 : 3);
  const s = [0, 1, 2, 3].map((i) => a * r ** i);
  const answer = a * r ** 4;
  return {
    ...NUM,
    prompt: "These numbers grow quickly. Is it adding, or something else?",
    sequence: [...s.map(String), "?"],
    options: numberOptions(rng, answer, [s[3] + (s[3] - s[2]), answer + s[0], answer - s[0] * r]),
    answer: String(answer),
    explanation: `Each number is multiplied by ${r}: ${s.join(", ")}, and ${s[3]} × ${r} = ${answer}.`,
  };
}

function growingGaps(rng) {
  const g = int(rng, 1, 3);
  const s = [int(rng, 1, 12)];
  for (let i = 0; i < 4; i += 1) s.push(s[i] + g + i);
  const nextGap = g + 4;
  const answer = s[4] + nextGap;
  const gaps = [0, 1, 2, 3].map((i) => `+${g + i}`).join(", ");
  return {
    ...NUM,
    prompt: "Look closely at the gaps between the numbers.",
    sequence: [...s.map(String), "?"],
    options: numberOptions(rng, answer, [s[4] + g + 3, answer + 1, answer + 2]),
    answer: String(answer),
    explanation: `The gap grows by one each time: ${gaps}, so the next step is +${nextGap}. ${s[4]} + ${nextGap} = ${answer}.`,
  };
}

const SHAPE_NAMES = { "●": "circle", "▲": "triangle", "■": "square", "◆": "diamond", "★": "star" };
const SHAPE_PATTERNS = ["AB", "ABC", "AAB", "ABB", "ABCD"];

function shapePattern(rng) {
  const type = pick(rng, SHAPE_PATTERNS);
  const symbols = shuffle(rng, Object.keys(SHAPE_NAMES));
  const group = type.split("").map((ch) => symbols[ch.charCodeAt(0) - 65]);
  const shown = type.length === 4 ? 7 : 5;
  const full = Array.from({ length: shown + 1 }, (_, i) => group[i % group.length]);
  const answer = full[shown];
  const distinct = [...new Set(group)];
  const options = shuffle(rng, [...distinct, ...symbols.filter((s) => !distinct.includes(s))].slice(0, 4));
  return {
    ...SHAPE,
    prompt: "Spot the group of shapes that keeps repeating.",
    sequence: [...full.slice(0, shown), "?"],
    options,
    answer,
    explanation: `The repeating group is ${group.map((s) => SHAPE_NAMES[s]).join(", ")}. Continuing the group, the next shape is the ${SHAPE_NAMES[answer]}.`,
  };
}

const OPS = {
  add: { fn: (a, b) => a + b, sym: "+", text: "Add the first two numbers to get the third" },
  multiply: { fn: (a, b) => a * b, sym: "×", text: "Multiply the first two numbers to get the third" },
  subtract: { fn: (a, b) => a - b, sym: "−", text: "Subtract the second number from the first to get the third" },
};
const FALLBACK_ROWS = {
  add: [[3, 5, 8], [4, 6, 10], [7, 2, 9]],
  multiply: [[2, 3, 6], [4, 5, 20], [3, 7, 21]],
  subtract: [[9, 4, 5], [12, 7, 5], [15, 10, 5]],
};

const makeRow = (rng, name) => {
  if (name === "multiply") return [int(rng, 2, 9), int(rng, 2, 9)];
  if (name === "subtract") {
    const a = int(rng, 8, 30);
    return [a, int(rng, 2, a - 2)];
  }
  return [int(rng, 2, 15), int(rng, 2, 15)];
};

function findRows(rng, name) {
  for (let tries = 0; tries < 50; tries += 1) {
    const rows = [0, 1, 2].map(() => {
      const [a, b] = makeRow(rng, name);
      return [a, b, OPS[name].fn(a, b)];
    });
    const onlyRule = Object.entries(OPS).every(([other, o]) => other === name || rows.slice(0, 2).some(([a, b, c]) => o.fn(a, b) !== c));
    if (onlyRule && new Set(rows.map((r) => r.join())).size === 3) return rows;
  }
  return FALLBACK_ROWS[name];
}

function gridPuzzle(rng) {
  const name = pick(rng, Object.keys(OPS));
  const op = OPS[name];
  const rows = findRows(rng, name);
  const [a, b, answer] = rows[2];
  const others = Object.entries(OPS).filter(([n]) => n !== name).map(([, o]) => o.fn(a, b));
  const sequence = rows.flat().map(String);
  sequence[8] = "?";
  const show = ([x, y, z]) => `${x} ${op.sym} ${y} = ${z}`;
  return {
    ...GRID,
    prompt: "The numbers in each row follow the same rule.",
    sequence,
    options: numberOptions(rng, answer, [...others, answer + 1, answer - 1]),
    answer: String(answer),
    explanation: `${op.text}: ${show(rows[0])}, ${show(rows[1])}, so ${show(rows[2])}.`,
  };
}

const PEOPLE = ["Ava", "Ben", "Cleo", "Dev", "Ema", "Finn", "Gus", "Hana", "Iris", "Jay", "Kira", "Leo", "Maya", "Noah", "Omar", "Pia", "Ravi", "Sana", "Theo", "Uma", "Zoe"];
const TRAITS = [
  { more: "taller", less: "shorter", most: "tallest", least: "shortest" },
  { more: "faster", less: "slower", most: "fastest", least: "slowest" },
  { more: "older", less: "younger", most: "oldest", least: "youngest" },
];

function logicPuzzle(rng) {
  const [x, y, z] = shuffle(rng, PEOPLE).slice(0, 3);
  const t = pick(rng, TRAITS);
  const say = (big, small) => (rng() < 0.5 ? `${big} is ${t.more} than ${small}.` : `${small} is ${t.less} than ${big}.`);
  const open = rng() < 0.2;
  const askMost = !open && rng() < 0.5;
  const word = askMost ? t.most : t.least;
  const clues = shuffle(rng, open ? [say(x, y), say(x, z)] : [say(x, y), say(y, z)]);
  const answer = open ? NOT_SURE : (askMost ? x : z);
  const explanation = open
    ? `${x} is ${t.more} than both ${y} and ${z}, but the clues never compare ${y} and ${z}. So we can't tell who is the ${word}.`
    : `In order from ${t.most} to ${t.least}: ${x}, ${y}, ${z}. So ${answer} is the ${word}.`;
  return {
    ...LOGIC,
    title: `Who is the ${word}?`,
    prompt: "Use the clues to put everyone in order.",
    statement: `${clues.join(" ")} Who is the ${word}?`,
    options: [...shuffle(rng, [x, y, z]), NOT_SURE],
    answer,
    explanation,
  };
}

const NUMBER_MAKERS = [stepSequence, timesSequence, growingGaps];
const MAKERS = [(rng) => pick(rng, NUMBER_MAKERS)(rng), shapePattern, logicPuzzle, gridPuzzle];

export function generateDailyPuzzle(key) {
  const rng = makeRng(key);
  const slot = ((dayNumber(key) % MAKERS.length) + MAKERS.length) % MAKERS.length;
  return { ...MAKERS[slot](rng), id: key };
}

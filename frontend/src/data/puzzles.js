export const POINTS_PER_CORRECT = 10;
export const PUZZLES_PER_LEVEL = 4;

export const CATEGORIES = [
  { name: "Number sequences", icon: "🔢", blurb: "Find what comes next" },
  { name: "Shape patterns", icon: "🔷", blurb: "Spot the repeating rule" },
  { name: "Logical reasoning", icon: "🧠", blurb: "Think it through" },
  { name: "Missing numbers", icon: "🧮", blurb: "Uncover the relationship" },
];

export const HINT_POINTS = 5;

export const NUM = { category: "Number sequences", icon: "🔢", kind: "number", title: "What comes next?" };
export const SHAPE = { category: "Shape patterns", icon: "🔷", kind: "shape", title: "Which shape comes next?" };
export const LOGIC = { category: "Logical reasoning", icon: "🧠", kind: "logic" };
export const GRID = { category: "Missing numbers", icon: "🧮", kind: "grid", title: "Find the missing number" };
export const NOT_SURE = "There is not enough information";

const BASE_PUZZLES = [
  // Level 1
  { ...NUM, prompt: "Each number grows by the same amount. Can you spot the step?", sequence: ["2", "4", "6", "8", "?"], options: ["9", "10", "12", "16"], answer: "10", explanation: "The sequence adds 2 each time: 2, 4, 6, 8, then 10." },
  { ...SHAPE, prompt: "Watch the two-shape pattern repeat.", sequence: ["●", "▲", "●", "▲", "?"], options: ["●", "▲", "■", "◆"], answer: "●", explanation: "The shapes alternate circle, triangle. After the triangle, the circle begins the pattern again." },
  { ...LOGIC, title: "Who has the taller plant?", prompt: "Use the clue to decide which conclusion must be true.", statement: "Mia's plant is taller than Leo's plant. Which conclusion is correct?", options: ["Mia's plant is taller", "Leo's plant is taller", "They are the same height", NOT_SURE], answer: "Mia's plant is taller", explanation: "The clue says Mia's plant is taller than Leo's, so Mia's plant is the taller one." },
  { ...GRID, prompt: "The numbers in each row follow the same relationship.", sequence: ["3", "5", "8", "4", "6", "10", "7", "2", "?"], options: ["8", "9", "10", "14"], answer: "9", explanation: "In each row, add the first two numbers to get the third: 3 + 5 = 8, 4 + 6 = 10, so 7 + 2 = 9." },
  // Level 2
  { ...NUM, prompt: "This time the numbers grow by a bigger step.", sequence: ["5", "10", "15", "20", "?"], options: ["22", "24", "25", "30"], answer: "25", explanation: "Each number is 5 more than the one before it: 5, 10, 15, 20, 25." },
  { ...SHAPE, prompt: "The pattern repeats in a group of three.", sequence: ["★", "●", "▲", "★", "●", "?"], options: ["★", "●", "▲", "■"], answer: "▲", explanation: "The repeating group is star, circle, triangle. After star and circle, the triangle completes the group." },
  { ...LOGIC, title: "Which animal is smallest?", prompt: "Follow the comparisons; you don't need to know their real-world sizes.", statement: "A rabbit is smaller than a fox. A fox is smaller than a bear. Which animal is smallest?", options: ["The rabbit", "The fox", "The bear", NOT_SURE], answer: "The rabbit", explanation: "The rabbit is smaller than the fox, and the fox is smaller than the bear. So the rabbit is the smallest." },
  { ...GRID, prompt: "Every row follows the same subtraction rule.", sequence: ["9", "4", "5", "12", "7", "5", "15", "?", "5"], options: ["8", "9", "10", "11"], answer: "10", explanation: "Subtract the second number from the first to get the third: 9 − 4 = 5, 12 − 7 = 5, so 15 − 10 = 5." },
  // Level 3
  { ...NUM, prompt: "Look at how much is added each time.", sequence: ["3", "6", "9", "12", "?"], options: ["14", "15", "16", "18"], answer: "15", explanation: "The sequence increases by 3 each time: 3, 6, 9, 12, 15." },
  { ...SHAPE, prompt: "The three-shape pattern repeats.", sequence: ["●", "▲", "■", "●", "▲", "?"], options: ["●", "▲", "■", "◆"], answer: "■", explanation: "The repeating group is circle, triangle, square. After the second circle and triangle, the square completes the group." },
  { ...LOGIC, title: "Which day is the race?", prompt: "Use the order of events to find the day.", statement: "The team practices on Tuesday. The race is the day after practice. Which day is the race?", options: ["Monday", "Tuesday", "Wednesday", "Thursday"], answer: "Wednesday", explanation: "Practice is on Tuesday and the race is the next day, so the race is on Wednesday." },
  { ...GRID, prompt: "Look down each column. Every row is made from the top row.", sequence: ["2", "3", "4", "4", "6", "8", "6", "9", "?"], options: ["10", "11", "12", "14"], answer: "12", explanation: "Compare each row with the top row (2, 3, 4). The middle row is double it: 4, 6, 8. The bottom row is three times it: 6, 9, and 4 × 3 = 12." },
  // Level 4
  { ...NUM, prompt: "Something different happens to each number. Is it adding, or something else?", sequence: ["1", "2", "4", "8", "?"], options: ["10", "12", "16", "32"], answer: "16", explanation: "Each number is doubled to make the next one: 1, 2, 4, 8, and 8 × 2 = 16." },
  { ...SHAPE, prompt: "This time the shapes come in pairs.", sequence: ["■", "■", "●", "●", "■", "■", "?"], options: ["■", "●", "▲", "★"], answer: "●", explanation: "The pattern is two squares, then two circles, over and over. After two squares, two circles come next." },
  { ...LOGIC, title: "What colour is Luna?", prompt: "If a rule is true for every member of a group, it is true for each one.", statement: "Every cat in Sam's house is grey. Luna is a cat in Sam's house. What colour is Luna?", options: ["Black", "Grey", "White", NOT_SURE], answer: "Grey", explanation: "All the cats in Sam's house are grey, and Luna is one of them, so Luna must be grey." },
  { ...GRID, prompt: "The numbers in each row follow the same relationship. Try more than adding!", sequence: ["2", "3", "6", "4", "5", "20", "3", "7", "?"], options: ["10", "18", "21", "24"], answer: "21", explanation: "Multiply the first two numbers to get the third: 2 × 3 = 6, 4 × 5 = 20, so 3 × 7 = 21." },
  // Level 5
  { ...NUM, prompt: "Check the gaps between the numbers. Do they stay the same?", sequence: ["1", "2", "4", "7", "11", "?"], options: ["15", "16", "17", "18"], answer: "16", explanation: "The gap grows by one each time: +1, +2, +3, +4, so the next step is +5. 11 + 5 = 16." },
  { ...SHAPE, prompt: "Watch which way the arrow points at each step.", sequence: ["↑", "→", "↓", "←", "↑", "?"], options: ["←", "↓", "↑", "→"], answer: "→", explanation: "The arrow turns a quarter turn clockwise each step: up, right, down, left, then back to up. After up comes right." },
  { ...LOGIC, title: "Where is the ball?", prompt: "Cross out the places it can't be.", statement: "A ball is hidden in one of three boxes: red, blue or green. It is not in the red box. It is not in the green box. Where is the ball?", options: ["The red box", "The blue box", "The green box", NOT_SURE], answer: "The blue box", explanation: "There are only three boxes. Once red and green are ruled out, the only box left is blue." },
  { ...GRID, prompt: "Every row adds up to the same total.", sequence: ["4", "9", "2", "3", "5", "7", "8", "1", "?"], options: ["3", "4", "5", "6"], answer: "6", explanation: "Each row adds up to 15: 4 + 9 + 2 = 15 and 3 + 5 + 7 = 15. So 8 + 1 + 6 = 15. The columns add up to 15 too!" },
  // Level 6
  { ...NUM, prompt: "Each number is made by multiplying a number by itself.", sequence: ["1", "4", "9", "16", "?"], options: ["21", "25", "32", "36"], answer: "25", explanation: "These are square numbers: 1 × 1, 2 × 2, 3 × 3, 4 × 4, so next is 5 × 5 = 25." },
  { ...SHAPE, prompt: "Count the stars at each step.", sequence: ["★", "★★", "★★★", "?"], options: ["★★★★", "★★", "★★★★★", "★"], answer: "★★★★", explanation: "One star is added at every step: 1, 2, 3, so the next step has 4 stars." },
  { ...LOGIC, title: "Which pet does Raj have?", prompt: "Each friend has a different pet. Use one clue at a time.", statement: "Tom, Zoe and Raj each have one pet: a dog, a cat or a fish. Tom has the dog. Zoe does not have the fish. Which pet does Raj have?", options: ["The dog", "The fish", "The cat", NOT_SURE], answer: "The fish", explanation: "Tom has the dog, so Zoe and Raj share the cat and the fish. Zoe doesn't have the fish, so Zoe has the cat and Raj has the fish." },
  { ...GRID, prompt: "This rule has two steps. Combine the first two numbers, then do one more thing.", sequence: ["5", "3", "16", "6", "2", "16", "7", "4", "?"], options: ["11", "22", "24", "28"], answer: "22", explanation: "Add the first two numbers, then double the result: (5 + 3) × 2 = 16, (6 + 2) × 2 = 16, so (7 + 4) × 2 = 22." },
];

const HINTS = [
  "How much bigger is 4 than 2? Check whether 6 and 8 make the same jump.",
  "Only two shapes are used, and they take turns.",
  "Read the clue again: it compares the two plants directly.",
  "Try combining the first two numbers in a row to make the third.",
  "Count the jump from 5 to 10.",
  "Split the line into groups of three and compare them.",
  "Line the animals up from smallest to biggest.",
  "What can you do with 9 and 4 to get 5?",
  "Count by the same number each time, like a times table.",
  "Find where the first shape appears again: that is where the group restarts.",
  "Which day comes right after Tuesday?",
  "Compare each bottom number with the number at the top of its column.",
  "Try multiplying instead of adding.",
  "Look at the shapes two at a time.",
  "Is Luna part of the group the rule talks about?",
  "2 and 3 make 6, but not by adding.",
  "Write down the jump between each pair of numbers.",
  "Imagine a clock hand turning a quarter turn at each step.",
  "Cross out every box the clues rule out.",
  "Add up the first row, then make the last row match it.",
  "1 is 1 × 1, and 4 is 2 × 2.",
  "Count how many stars are added at each step.",
  "Start with what you know for sure: who has the dog?",
  "5 + 3 = 8. How do you get from 8 to 16?",
];

export const PUZZLES = BASE_PUZZLES.map((p, i) => ({ ...p, hint: HINTS[i] }));

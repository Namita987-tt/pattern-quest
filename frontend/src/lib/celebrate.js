import confetti from "canvas-confetti";

const COLORS = ["#c4aaff", "#ff9fce", "#66e4ed", "#ffd166", "#6ee7b7"];
const LEVEL_NOTES = [659.25, 880, 1174.66];
const QUEST_NOTES = [523.25, 659.25, 783.99, 1046.5];
let audioCtx;

function playChime(notes) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  audioCtx = audioCtx || new AudioCtx();
  if (audioCtx.state === "suspended") audioCtx.resume();
  const start = audioCtx.currentTime + 0.02;
  notes.forEach((freq, i) => {
    const t = start + i * 0.12;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.12, t + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.75);
  });
}

const burst = (opts) => confetti({ colors: COLORS, disableForReducedMotion: true, zIndex: 60, ...opts });

export function celebrate(kind, withSound) {
  if (kind === "quest") {
    burst({ particleCount: 140, spread: 100, startVelocity: 45, origin: { y: 0.55 } });
    setTimeout(() => {
      burst({ particleCount: 70, angle: 60, spread: 65, origin: { x: 0, y: 0.7 } });
      burst({ particleCount: 70, angle: 120, spread: 65, origin: { x: 1, y: 0.7 } });
    }, 280);
  } else {
    burst({ particleCount: 80, spread: 75, origin: { y: 0.65 } });
  }
  if (!withSound) return;
  try {
    playChime(kind === "quest" ? QUEST_NOTES : LEVEL_NOTES);
  } catch (error) {
    console.warn("Celebration sound could not play.", error);
  }
}

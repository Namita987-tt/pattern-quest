import { useEffect, useState } from "react";
import "@/App.css";
import { PUZZLES } from "@/data/puzzles";
import { useGameState } from "@/hooks/useGameState";
import { TopBar } from "@/components/game/TopBar";
import { HomeScreen } from "@/components/game/HomeScreen";
import { GameScreen } from "@/components/game/GameScreen";
import { CompleteScreen } from "@/components/game/CompleteScreen";
import { HowToModal } from "@/components/game/HowToModal";

const scrollTop = () => { window.scrollTo({ top: 0, behavior: "smooth" }); };

export default function App() {
  const { state, answer, next, restart } = useGameState();
  const isComplete = state.index >= PUZZLES.length;
  const [screen, setScreen] = useState(isComplete ? "complete" : "home");
  const [howOpen, setHowOpen] = useState(false);
  const view = screen === "game" && isComplete ? "complete" : screen;

  useEffect(scrollTop, [screen]);

  const goHome = () => setScreen("home");
  const startGame = () => {
    if (isComplete) restart();
    setScreen("game");
  };
  const restartGame = () => {
    restart();
    setScreen("game");
    scrollTop();
  };
  const confirmRestart = () => {
    const hasProgress = Object.keys(state.answered).length > 0;
    if (!hasProgress || window.confirm("Restart the game? Your current progress will be cleared (your best score stays).")) restartGame();
  };
  const nextPuzzle = () => {
    if (state.index + 1 >= PUZZLES.length) setScreen("complete");
    next();
    scrollTop();
  };
  const closeHow = () => {
    setHowOpen(false);
    document.getElementById("how-button")?.focus();
  };

  return (
    <div className="app-shell">
      <TopBar bestScore={state.bestScore} onHome={goHome} />
      <main>
        {view === "home" && <HomeScreen state={state} isComplete={isComplete} onStart={startGame} onHow={() => setHowOpen(true)} />}
        {view === "game" && <GameScreen state={state} onAnswer={answer} onNext={nextPuzzle} onHome={goHome} onRestart={confirmRestart} />}
        {view === "complete" && <CompleteScreen state={state} onPlayAgain={restartGame} onHome={goHome} />}
      </main>
      <HowToModal open={howOpen} onClose={closeHow} onStart={() => { setHowOpen(false); startGame(); }} />
    </div>
  );
}

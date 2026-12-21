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
        {screen === "home" && <HomeScreen state={state} isComplete={isComplete} onStart={startGame} onHow={() => setHowOpen(true)} />}
        {screen === "game" && <GameScreen state={state} onAnswer={answer} onNext={nextPuzzle} onHome={goHome} onRestart={restartGame} />}
        {screen === "complete" && <CompleteScreen state={state} onPlayAgain={restartGame} onHome={goHome} />}
      </main>
      <HowToModal open={howOpen} onClose={closeHow} onStart={() => { setHowOpen(false); startGame(); }} />
    </div>
  );
}

import { useEffect, useState } from "react";
import "@/App.css";
import { unlockedLevelAt } from "@/data/packs";
import { useGameState } from "@/hooks/useGameState";
import { useSoundPref } from "@/hooks/useSoundPref";
import { useDailyPuzzle } from "@/hooks/useDailyPuzzle";
import { useBadges } from "@/hooks/useBadges";
import { celebrate } from "@/lib/celebrate";
import { TopBar } from "@/components/game/TopBar";
import { HomeScreen } from "@/components/game/HomeScreen";
import { GameScreen } from "@/components/game/GameScreen";
import { DailyScreen } from "@/components/game/DailyScreen";
import { CompleteScreen } from "@/components/game/CompleteScreen";
import { HowToModal } from "@/components/game/HowToModal";
import { BadgeToast } from "@/components/game/BadgeToast";

const scrollTop = () => { window.scrollTo({ top: 0, behavior: "smooth" }); };

export default function App() {
  const game = useGameState();
  const { state, pack, run, bestScore } = game;
  const total = pack.puzzles.length;
  const isComplete = run.index >= total;
  const [screen, setScreen] = useState(isComplete ? "complete" : "home");
  const [howOpen, setHowOpen] = useState(false);
  const [soundOn, toggleSound] = useSoundPref();
  const daily = useDailyPuzzle();
  const badges = useBadges(state, daily.history, daily.bestStreak);
  const view = (screen === "game" && isComplete && "complete") || (screen === "complete" && !isComplete && "home") || screen;

  useEffect(scrollTop, [screen]);

  const goHome = () => setScreen("home");
  const startGame = (packId) => {
    game.start(packId);
    setScreen("game");
    scrollTop();
  };
  const restartGame = () => {
    game.restart();
    setScreen("game");
    scrollTop();
  };
  const confirmRestart = () => {
    if (run.answeredCount === 0 || window.confirm("Restart this pack? Your current progress will be cleared (your best score stays).")) restartGame();
  };
  const handleAnswer = (option) => {
    if (isComplete || run.answered[run.index]) return;
    game.answer(option);
    if (unlockedLevelAt(run.index, total)) celebrate("level", soundOn);
  };
  const nextPuzzle = () => {
    if (run.index + 1 >= total) {
      setScreen("complete");
      celebrate("quest", soundOn);
    }
    game.next();
    scrollTop();
  };
  const handleDailyAnswer = (option) => {
    if (daily.result) return;
    daily.answer(option);
    if (option === daily.puzzle.answer) celebrate("level", soundOn);
  };
  const closeHow = () => {
    setHowOpen(false);
    document.getElementById("how-button")?.focus();
  };

  return (
    <div className="app-shell">
      <TopBar bestScore={bestScore} soundOn={soundOn} onToggleSound={toggleSound} onHome={goHome} />
      <main>
        {view === "home" && (
          <HomeScreen
            pack={pack}
            run={run}
            runs={state.runs}
            completed={state.completed}
            best={state.best}
            daily={daily}
            earned={badges.earned}
            onStart={startGame}
            onHow={() => setHowOpen(true)}
            onOpenDaily={() => setScreen("daily")}
          />
        )}
        {view === "daily" && <DailyScreen daily={daily} onAnswer={handleDailyAnswer} onHome={goHome} />}
        {view === "game" && (
          <GameScreen pack={pack} run={run} onAnswer={handleAnswer} onHint={game.revealHint} onNext={nextPuzzle} onHome={goHome} onRestart={confirmRestart} />
        )}
        {view === "complete" && (
          <CompleteScreen pack={pack} run={run} onPlayAgain={restartGame} onPickPack={startGame} onHome={goHome} />
        )}
      </main>
      <HowToModal open={howOpen} onClose={closeHow} onStart={() => { setHowOpen(false); startGame(); }} />
      <BadgeToast ids={badges.fresh} onDismiss={badges.dismiss} />
    </div>
  );
}

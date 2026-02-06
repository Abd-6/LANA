import { useEffect, useState } from "react";
import { useGameSession, useStartGame, useUpdateProgress } from "@/hooks/use-game";
import { ScannerLevel } from "@/components/ScannerLevel";
import { RunnerLevel } from "@/components/RunnerLevel";
import { ProposalLevel } from "@/components/ProposalLevel";
import { VictoryLevel } from "@/components/VictoryLevel";
import { AnimatePresence, motion } from "framer-motion";

// Using the type directly from hook context or schema
type GameStage = "scanner" | "runner" | "proposal" | "completed";

export default function GamePage() {
  const { sessionId } = useGameSession();
  const startGame = useStartGame();
  const updateProgress = useUpdateProgress();
  
  // Local state for immediate UI updates, synced with server in background
  const [stage, setStage] = useState<GameStage>("scanner");

  // Initialize session on mount
  useEffect(() => {
    // In a real app we might fetch existing session state here
    startGame.mutate(sessionId);
  }, []);

  const handleStageComplete = (nextStage: GameStage) => {
    setStage(nextStage);
    updateProgress.mutate({ sessionId, stage: nextStage });
  };

  return (
    <div className="min-h-screen w-full bg-neutral-950 text-white overflow-hidden relative">
      {/* Global CRT scanline effect */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-10 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>
      
      {/* Background ambience */}
      <div className="fixed inset-0 pointer-events-none bg-gradient-to-b from-black via-[#050005] to-[#100005]"></div>

      <AnimatePresence mode="wait">
        {stage === "scanner" && (
          <motion.div
            key="scanner"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.5, filter: "blur(10px)" }}
            className="w-full h-full"
          >
            <ScannerLevel onComplete={() => handleStageComplete("runner")} />
          </motion.div>
        )}

        {stage === "runner" && (
          <motion.div
            key="runner"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            className="w-full h-full"
          >
            <RunnerLevel onComplete={() => handleStageComplete("proposal")} />
          </motion.div>
        )}

        {stage === "proposal" && (
          <motion.div
            key="proposal"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "brightness(2)" }}
            className="w-full h-full"
          >
            <ProposalLevel onComplete={() => handleStageComplete("completed")} />
          </motion.div>
        )}

        {stage === "completed" && (
          <motion.div
            key="victory"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full h-full"
          >
            <VictoryLevel />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

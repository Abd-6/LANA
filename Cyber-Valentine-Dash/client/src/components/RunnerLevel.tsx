import { useState, useEffect, useRef } from "react";
import { motion, useAnimationControls } from "framer-motion";
import { playSound } from "@/lib/sounds";
import { User, Heart, MapPin, Clock } from "lucide-react";

interface RunnerLevelProps {
  onComplete: () => void;
}

export function RunnerLevel({ onComplete }: RunnerLevelProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("TAP TO JUMP");
  
  const runnerRef = useRef<HTMLDivElement>(null);
  const obstacleRef = useRef<HTMLDivElement>(null);
  const gameLoopRef = useRef<number>(0);
  
  const [isJumping, setIsJumping] = useState(false);

  // Constants
  const JUMP_DURATION = 800; // ms
  const WIN_SCORE = 1000; // Roughly 10-15 seconds

  // Jump logic
  const jump = () => {
    if (isJumping || gameOver || !isPlaying) return;
    setIsJumping(true);
    playSound('jump');
    
    setTimeout(() => {
      setIsJumping(false);
    }, JUMP_DURATION);
  };

  // Start logic
  const startGame = () => {
    setIsPlaying(true);
    setGameOver(false);
    setScore(0);
    setMessage("REACH LANA!");
  };

  // Game Loop for collision detection and score
  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const checkCollision = () => {
      const runner = runnerRef.current?.getBoundingClientRect();
      const obstacle = obstacleRef.current?.getBoundingClientRect();

      if (runner && obstacle) {
        // Simple AABB collision with some padding for forgiveness
        const padding = 15;
        const hasCollision = !(
          runner.right - padding < obstacle.left + padding || 
          runner.left + padding > obstacle.right - padding || 
          runner.bottom - padding < obstacle.top + padding || 
          runner.top + padding > obstacle.bottom - padding
        );

        if (hasCollision) {
          handleGameOver();
        }
      }

      setScore(prev => prev + 5);
      gameLoopRef.current = requestAnimationFrame(checkCollision);
    };

    gameLoopRef.current = requestAnimationFrame(checkCollision);

    return () => cancelAnimationFrame(gameLoopRef.current);
  }, [isPlaying, gameOver]);

  // Win condition check
  useEffect(() => {
    if (score >= WIN_SCORE && !gameOver) {
      handleWin();
    }
  }, [score, gameOver]);

  const handleGameOver = () => {
    setGameOver(true);
    setIsPlaying(false);
    playSound('hit');
    setMessage("TRY AGAIN!");
    // Vibrate fail
    if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
  };

  const handleWin = () => {
    setGameOver(true);
    setIsPlaying(false);
    playSound('win');
    setMessage("ARRIVED!");
    setTimeout(onComplete, 1500);
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-neutral-900 flex flex-col overflow-hidden touch-none select-none"
      onClick={jump}
    >
      {/* HUD */}
      <div className="absolute top-4 left-4 right-4 flex justify-between font-cyber text-neon-cyan z-20">
        <div>DISTANCE: {Math.floor(score / 10)}m</div>
        <div className="text-neon-pink">TARGET: {WIN_SCORE / 10}m</div>
      </div>

      {/* Message Overlay */}
      {(!isPlaying || gameOver) && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-6xl font-black text-white drop-shadow-[0_0_15px_rgba(255,0,60,0.8)] mb-4 font-cyber">
              {message}
            </h2>
            {score >= WIN_SCORE ? (
               <p className="text-neon-cyan text-xl animate-pulse">LEVEL COMPLETE</p>
            ) : (
              <button 
                onClick={(e) => { e.stopPropagation(); startGame(); }}
                className="px-8 py-3 bg-neon-red text-white font-bold rounded-none border border-white hover:bg-red-600 active:scale-95 transition-all box-neon-red"
              >
                {score > 0 ? "RETRY" : "START RUN"}
              </button>
            )}
            <p className="mt-4 text-xs text-neutral-400">TAP SCREEN TO JUMP</p>
          </motion.div>
        </div>
      )}

      {/* Game World */}
      <div className="relative flex-1 w-full max-w-4xl mx-auto overflow-hidden border-x border-neutral-800">
        
        {/* Background elements (Parallax hints) */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center grayscale contrast-200"></div>
        
        {/* Ground */}
        <div className="absolute bottom-0 w-full h-32 border-t-2 border-neon-cyan bg-gradient-to-t from-cyan-900/20 to-transparent">
             {/* Grid floor effect */}
             <div className="w-full h-full" style={{ 
                backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(0, 255, 234, .3) 25%, rgba(0, 255, 234, .3) 26%, transparent 27%, transparent 74%, rgba(0, 255, 234, .3) 75%, rgba(0, 255, 234, .3) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 255, 234, .3) 25%, rgba(0, 255, 234, .3) 26%, transparent 27%, transparent 74%, rgba(0, 255, 234, .3) 75%, rgba(0, 255, 234, .3) 76%, transparent 77%, transparent)',
                backgroundSize: '50px 50px',
                transform: 'perspective(500px) rotateX(60deg) translateY(0px) translateZ(-100px)'
             }}></div>
        </div>

        {/* Character (Abdalrahman) */}
        <div 
          ref={runnerRef}
          className={`absolute left-8 md:left-24 bottom-32 w-12 h-12 flex items-center justify-center transition-transform duration-300 ease-out`}
          style={{ 
            transform: `translateY(${isJumping ? '-150px' : '0px'}) rotate(${isJumping ? '360deg' : '0deg'})`,
            transition: 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
          }}
        >
          <div className="w-full h-full bg-black border-2 border-neon-cyan shadow-[0_0_15px_#00FFEA] flex items-center justify-center rounded-sm">
             <User className="text-neon-cyan w-8 h-8" />
          </div>
          {/* Shadow */}
          <div className="absolute -bottom-8 w-10 h-2 bg-black/50 rounded-full blur-sm transition-all"
               style={{ transform: `scale(${isJumping ? 0.5 : 1})`, opacity: isJumping ? 0.3 : 0.8 }}
          />
        </div>

        {/* Obstacle Spawner */}
        {isPlaying && (
          <div 
            ref={obstacleRef}
            className="absolute bottom-32 right-[-50px] w-10 h-10 flex items-center justify-center animate-game-slide"
            // Note: In a real robust game we'd manage position via JS state for smoother frames, 
            // but CSS animation is performant enough for a simple web toy.
            // We need to remove and re-add class to restart animation or use keyframes.
            style={{ 
                animation: `slideLeft ${Math.max(1.5, 2.5 - (score/1000))}s linear infinite` 
            }}
          >
             {/* Randomize obstacle icon visually (logic simplified here to just alternate or random) */}
             <div className="w-full h-full border border-neon-red bg-red-900/20 box-neon-red flex items-center justify-center transform rotate-45">
                <div className="transform -rotate-45">
                    {Math.random() > 0.5 ? <MapPin className="text-neon-red w-6 h-6" /> : <Clock className="text-neon-red w-6 h-6" />}
                </div>
             </div>
          </div>
        )}

        {/* Goal (Lana) - Appears at end */}
        {score >= WIN_SCORE - 100 && (
           <motion.div 
             initial={{ x: 500 }}
             animate={{ x: 0 }}
             transition={{ duration: 2 }}
             className="absolute right-12 bottom-32 w-16 h-16 flex flex-col items-center"
           >
              <div className="w-12 h-12 rounded-full border-2 border-neon-pink bg-pink-900/30 flex items-center justify-center box-neon-pink animate-bounce">
                <Heart className="text-neon-pink fill-neon-pink w-6 h-6" />
              </div>
              <span className="text-xs text-neon-pink font-bold mt-2 bg-black/50 px-2 rounded">LANA</span>
           </motion.div>
        )}

      </div>

      <style>{`
        @keyframes slideLeft {
          from { transform: translateX(100vw); }
          to { transform: translateX(-120vw); }
        }
      `}</style>
    </div>
  );
}

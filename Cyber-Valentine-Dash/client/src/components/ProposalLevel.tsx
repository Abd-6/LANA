import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { playSound } from "@/lib/sounds";
import { Heart } from "lucide-react";

interface ProposalLevelProps {
  onComplete: () => void;
}

export function ProposalLevel({ onComplete }: ProposalLevelProps) {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [hasMoved, setHasMoved] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const moveButton = () => {
    if (!containerRef.current) return;
    
    const container = containerRef.current.getBoundingClientRect();
    const btnWidth = 100; // approx width
    const btnHeight = 50; // approx height

    // Calculate random position within container bounds, keeping padding
    const padding = 20;
    const maxX = container.width - btnWidth - padding;
    const maxY = container.height - btnHeight - padding;

    const newX = Math.random() * (maxX - padding) + padding;
    const newY = Math.random() * (maxY - padding) + padding;

    setNoButtonPos({ x: newX, y: newY });
    setHasMoved(true);
    playSound('hit'); // Funny sound when it runs away
  };

  const handleYes = () => {
    playSound('win');
    // Confetti explosion again? Maybe just transition
    onComplete();
  };

  return (
    <div ref={containerRef} className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center p-6 overflow-hidden">
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-8 mb-20 relative z-10"
      >
        <div className="inline-block p-4 rounded-full border-2 border-neon-pink box-neon-pink mb-4">
          <Heart className="w-16 h-16 text-neon-pink fill-neon-pink animate-pulse" />
        </div>
        
        <h1 className="text-3xl md:text-5xl font-bold text-white font-arabic leading-relaxed drop-shadow-[0_0_10px_rgba(255,105,180,0.8)]">
          هل تقبلين أن تكوني<br />
          <span className="text-neon-pink text-5xl md:text-7xl block mt-2">فالنتاين خاصتي؟</span>
        </h1>
        
        <p className="text-neon-cyan font-cyber tracking-widest text-sm md:text-base opacity-80">
          WILL YOU BE MY VALENTINE?
        </p>
      </motion.div>

      <div className="flex items-center gap-8 md:gap-16">
        <motion.button
          onClick={handleYes}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 bg-neon-pink text-white text-xl font-bold rounded-lg border-2 border-white shadow-[0_0_20px_#FF69B4] hover:bg-pink-600 transition-all z-20"
        >
          YES, I WILL! ❤️
        </motion.button>

        <motion.button
          // If hasn't moved yet, it's relative in flex flow. Once moved, it becomes fixed/absolute via style
          style={hasMoved ? { 
            position: 'absolute', 
            left: noButtonPos.x, 
            top: noButtonPos.y 
          } : {}}
          onMouseEnter={moveButton}
          onTouchStart={(e) => { e.preventDefault(); moveButton(); }} // Mobile touch
          className="px-8 py-4 bg-neutral-800 text-neutral-400 text-xl font-bold rounded-lg border border-neutral-600 hover:text-white transition-all z-20"
        >
          NO
        </motion.button>
      </div>

      {/* Decorative background hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
         {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-neon-pink"
              initial={{ 
                x: Math.random() * window.innerWidth, 
                y: window.innerHeight + 100, 
                scale: Math.random() * 0.5 + 0.5 
              }}
              animate={{ y: -100 }}
              transition={{ 
                duration: Math.random() * 5 + 5, 
                repeat: Infinity, 
                delay: Math.random() * 5 
              }}
            >
              <Heart />
            </motion.div>
         ))}
      </div>
    </div>
  );
}

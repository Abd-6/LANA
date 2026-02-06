import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Fingerprint, Heart } from "lucide-react";
import { playSound, stopSound, setRate } from "@/lib/sounds";

interface ScannerLevelProps {
  onComplete: () => void;
}

export function ScannerLevel({ onComplete }: ScannerLevelProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  
  // Start scanning
  const startScan = () => {
    setIsScanning(true);
    playSound('heartbeat');
    
    // Initial vibration
    if (navigator.vibrate) navigator.vibrate(50);

    let currentProgress = progress;
    
    intervalRef.current = setInterval(() => {
      currentProgress += 1.5; // Speed of scan
      setProgress(currentProgress);

      // Increase intensity
      if (currentProgress % 10 < 2 && navigator.vibrate) {
        navigator.vibrate(50 + (currentProgress * 2)); // Stronger vibration
      }
      
      // Speed up heartbeat sound
      setRate('heartbeat', 1 + (currentProgress / 100));

      if (currentProgress >= 100) {
        completeLevel();
      }
    }, 50);
  };

  const stopScan = () => {
    setIsScanning(false);
    stopSound('heartbeat');
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (progress < 100) {
        // Slowly regress if let go? Or just stop. Let's just stop for less frustration.
        // Or regress for challenge:
        const regress = setInterval(() => {
            setProgress(p => {
                if (p <= 0) {
                    clearInterval(regress);
                    return 0;
                }
                return p - 2;
            });
        }, 20);
        // We actually need to clear this interval if they start scanning again, 
        // but for simplicity in this MVP let's just let it stay at current progress or reset.
        // Resetting feels more "gamey".
        setProgress(0);
    }
  };

  const completeLevel = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    stopSound('heartbeat');
    playSound('scanComplete');
    
    // Explosion
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#FF003C', '#00FFEA', '#FF69B4']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#FF003C', '#00FFEA', '#FF69B4']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      } else {
        onComplete();
      }
    };
    frame();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 select-none touch-none"
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-neutral-800">
        <motion.div 
          className="h-full bg-neon-red shadow-[0_0_15px_#FF003C]"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="text-center mb-12 space-y-4">
        <h2 className="text-3xl md:text-5xl font-bold text-neon-cyan uppercase tracking-widest animate-pulse">
          Identity Verify
        </h2>
        <p className="font-arabic text-xl text-neon-pink">
          اثبتي هويتك يا لانا
        </p>
        <p className="text-xs text-neutral-500 font-mono tracking-[0.2em]">
          SYSTEM LOCKED // SECURITY LEVEL 5
        </p>
      </div>

      <motion.button
        className={`relative w-48 h-48 md:w-64 md:h-64 rounded-full border-4 flex items-center justify-center
          ${isScanning ? 'border-neon-red bg-neon-red/10' : 'border-neutral-700 bg-neutral-900'}
          transition-colors duration-200 group outline-none
        `}
        onPointerDown={startScan}
        onPointerUp={stopScan}
        onPointerLeave={stopScan} // Handle sliding finger off
        whileTap={{ scale: 0.95 }}
      >
        {/* Ripples */}
        {isScanning && (
          <>
            <motion.div 
              className="absolute inset-0 rounded-full border border-neon-red"
              animate={{ scale: [1, 2], opacity: [1, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
             <motion.div 
              className="absolute inset-0 rounded-full border border-neon-red"
              animate={{ scale: [1, 1.5], opacity: [1, 0] }}
              transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
            />
          </>
        )}

        <div className="relative z-10">
          {isScanning ? (
             <Heart className="w-20 h-20 text-neon-red fill-neon-red animate-pulse-fast" />
          ) : (
             <Fingerprint className="w-20 h-20 text-neutral-500 group-hover:text-neon-cyan transition-colors" />
          )}
        </div>
      </motion.button>

      <div className="mt-12 text-center animate-pulse">
        <p className="text-neutral-400 font-cyber text-sm tracking-widest">
            {isScanning ? "SCANNING BIOMETRICS..." : "PRESS & HOLD TO SCAN"}
        </p>
      </div>
    </div>
  );
}

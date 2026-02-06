import { motion } from "framer-motion";
import { Phone, Heart } from "lucide-react";
import confetti from "canvas-confetti";
import { useEffect } from "react";
import { playSound } from "@/lib/sounds";

export function VictoryLevel() {
  
  useEffect(() => {
    playSound('win');
    const interval = setInterval(() => {
        confetti({
            particleCount: 50,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#FF003C', '#00FFEA', '#FF69B4']
        });
        confetti({
            particleCount: 50,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#FF003C', '#00FFEA', '#FF69B4']
        });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Replace with your actual number
  const WHATSAPP_NUMBER = "97100000000"; // Placeholder
  const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Yes%20I%20will%20be%20your%20Valentine!%20%F0%9F%92%96`;

  return (
    <div className="fixed inset-0 z-50 bg-neutral-950 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
      
      <div className="absolute inset-0 crt-overlay pointer-events-none z-20"></div>

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", bounce: 0.5 }}
        className="relative z-10 mb-12"
      >
        <div className="w-40 h-40 mx-auto bg-neon-red/20 rounded-full flex items-center justify-center border-4 border-neon-red box-neon-red animate-pulse">
            <Heart className="w-20 h-20 text-neon-red fill-neon-red" />
        </div>
      </motion.div>

      <motion.h1 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-4xl md:text-6xl font-bold font-arabic text-white mb-4 drop-shadow-[0_0_15px_#FF69B4]"
      >
        كنت عارف والله!
      </motion.h1>
      
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-neon-cyan font-cyber text-xl md:text-2xl mb-12 tracking-wider uppercase"
      >
        Mission Accomplished
      </motion.p>

      <motion.a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="group relative px-8 py-5 bg-[#25D366] text-white rounded-xl font-bold text-xl flex items-center gap-3 shadow-[0_0_30px_rgba(37,211,102,0.4)] border border-white hover:shadow-[0_0_50px_rgba(37,211,102,0.6)] transition-all z-30"
      >
        <Phone className="w-6 h-6 animate-bounce" />
        <span>CALL ME NOW</span>
        <div className="absolute inset-0 rounded-xl border border-white opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"></div>
      </motion.a>

    </div>
  );
}

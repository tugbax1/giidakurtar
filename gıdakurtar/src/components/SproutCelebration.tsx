import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, Award, Recycle, Check, Trees } from 'lucide-react';

interface SproutCelebrationProps {
  isOpen: boolean;
  count: number;
  onClose: () => void;
}

export default function SproutCelebration({ isOpen, count, onClose }: SproutCelebrationProps) {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; delay: number; duration: number }[]>([]);

  useEffect(() => {
    if (isOpen) {
      // Generate some floating green leaves
      const newParticles = Array.from({ length: 40 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100, // percentage width
        y: 100 + Math.random() * 20, // start below screen
        size: 8 + Math.random() * 16, // random px size
        delay: Math.random() * 1.5,
        duration: 3 + Math.random() * 3,
      }));
      setParticles(newParticles);

      // Auto dismiss after 6.5 seconds
      const timer = setTimeout(() => {
        onClose();
      }, 6500);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[300] flex items-center justify-center pointer-events-none">
        {/* Fullscreen Backdrop blur for celebrating */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/75 backdrop-blur-md pointer-events-auto"
          onClick={onClose}
        />

        {/* Falling Leaves particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {particles.map((p) => (
            <motion.div
              key={p.id}
              initial={{ y: '110vh', x: `${p.x}vw`, opacity: 0, rotate: 0 }}
              animate={{ 
                y: '-20vh', 
                x: `${p.x + (Math.sin(p.id) * 15)}vw`,
                opacity: [0, 1, 1, 0],
                rotate: 360 + p.id * 20
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                ease: 'easeOut',
                repeat: Infinity,
                repeatDelay: Math.random() * 2
              }}
              className="absolute text-primary-container"
              style={{ width: p.size, height: p.size }}
            >
              <Leaf className="w-full h-full text-green-400 fill-green-400/30" />
            </motion.div>
          ))}
        </div>

        {/* Celebrating card */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 15 }}
          transition={{ type: 'spring', damping: 20, stiffness: 180 }}
          className="relative bg-surface rounded-[32px] w-[92%] max-w-lg p-8 shadow-2xl shadow-primary/30 border border-primary/20 pointer-events-auto overflow-hidden text-center flex flex-col items-center"
        >
          {/* Subtle light glow */}
          <div className="absolute -top-32 w-72 h-72 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />

          {/* Growing Plant / Tree SVG Animation */}
          <div className="relative w-48 h-48 bg-background rounded-full border border-primary/10 shadow-inner flex items-center justify-center overflow-hidden mb-6">
            <svg viewBox="0 0 100 100" className="w-36 h-36">
              {/* Soil heap */}
              <motion.path 
                d="M30,85 Q50,78 70,85 L70,90 L30,90 Z" 
                fill="#5c4033"
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
              />

              {/* Main tree trunk growth: Animated stroke drawing path */}
              <motion.path
                d="M50,85 L50,45"
                stroke="#8b5a2b"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
              />

              {/* Branched arm left */}
              <motion.path
                d="M50,65 Q42,55 35,52"
                stroke="#8b5a2b"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 1.5, ease: "easeOut" }}
              />

              {/* Branched arm right */}
              <motion.path
                d="M50,55 Q58,45 65,42"
                stroke="#8b5a2b"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 1.8, ease: "easeOut" }}
              />

              {/* Leaves spreading - Left branch */}
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", delay: 2.2, stiffness: 100 }}
              >
                {/* Sprout on left branch top */}
                <path d="M35,52 Q30,45 35,38 Q40,45 35,52" fill="#22c55e" />
                <path d="M35,52 Q28,52 26,46 Q33,46 35,52" fill="#4ade80" />
              </motion.g>

              {/* Leaves spreading - Right branch */}
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", delay: 2.5, stiffness: 100 }}
              >
                {/* Sprout on right branch top */}
                <path d="M65,42 Q70,35 65,28 Q60,35 65,42" fill="#22c55e" />
                <path d="M65,42 Q72,42 74,36 Q67,36 65,42" fill="#4ade80" />
              </motion.g>

              {/* Rich Leaves spreading - Crown of the tree */}
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", delay: 2.8, stiffness: 80, damping: 10 }}
              >
                <circle cx="50" cy="40" r="12" fill="#15803d" />
                <circle cx="43" cy="35" r="10" fill="#166534" />
                <circle cx="57" cy="35" r="10" fill="#22c55e" />
                <circle cx="50" cy="28" r="9" fill="#4ade80" />
                <circle cx="45" cy="28" r="6" fill="#86efac" />
                <circle cx="54" cy="28" r="6" fill="#86efac" />
              </motion.g>

              {/* Small blooming fruits/flowers */}
              <motion.circle 
                cx="50" cy="35" r="2.5" 
                fill="#ef4444" 
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.3, 1] }}
                transition={{ delay: 3.5, duration: 0.5 }}
              />
              <motion.circle 
                cx="42" cy="40" r="2" 
                fill="#ef4444" 
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.3, 1] }}
                transition={{ delay: 3.7, duration: 0.5 }}
              />
              <motion.circle 
                cx="58" cy="38" r="2" 
                fill="#ef4444" 
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.3, 1] }}
                transition={{ delay: 3.9, duration: 0.5 }}
              />

              {/* Little growing sun or light rays in background */}
              <motion.circle 
                cx="15" cy="15" r="4" 
                fill="#fbbf24" 
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 0.8, scale: 1 }}
                transition={{ delay: 1.2, duration: 1 }}
              />
            </svg>

            {/* Glowing badge */}
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 3.1 }}
              className="absolute bottom-3 bg-primary text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-lg flex items-center gap-1"
            >
              <Recycle size={10} className="animate-spin" style={{ animationDuration: '6s' }} />
              DÜNYA DOSTU
            </motion.div>
          </div>

          {/* Title and celebration detail */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <h2 className="text-3xl font-black text-primary tracking-tight">Harikasınız! 🌱</h2>
            <p className="text-on-surface font-extrabold text-base mt-2">
              Tam {count} {count === 1 ? 'öğün' : 'öğünü'} başarıyla kurtardınız!
            </p>
            <p className="text-on-surface-variant text-xs mt-3 max-w-sm px-4 leading-relaxed font-semibold opacity-75">
              Katkınızla bir fidan daha canlandı, karbon ayak iziniz azaldı. Doğa projelerimize verdiğiniz güçlü fayda için teşekkür ederiz!
            </p>
          </motion.div>

          {/* Impact Stats Inside Celebration Modal */}
          <div className="grid grid-cols-2 gap-3 w-full mt-6 bg-background p-4 rounded-2xl border border-outline-variant/10">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.8 }}
              className="text-left"
            >
              <span className="text-[10px] font-black uppercase tracking-wider text-outline block leading-none mb-1">Engellenen Karbon</span>
              <span className="text-lg font-black text-secondary flex items-center gap-1">
                <Leaf size={16} className="text-secondary" />
                {(count * 0.4).toFixed(1)} kg CO₂
              </span>
            </motion.div>

            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 2.1 }}
              className="text-left border-l border-outline-variant/20 pl-4"
            >
              <span className="text-[10px] font-black uppercase tracking-wider text-outline block leading-none mb-1">Sosyal Etki Katsayısı</span>
              <span className="text-lg font-black text-primary flex items-center gap-1">
                <Award size={16} className="text-primary" />
                +{count * 10} Puan
              </span>
            </motion.div>
          </div>

          {/* Success Close button */}
          <motion.button
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.6 }}
            onClick={onClose}
            className="w-full h-12 mt-6 bg-primary text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:bg-primary/95 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
          >
            <Check size={16} strokeWidth={3} />
            Kurtarmaya Devam Et
          </motion.button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

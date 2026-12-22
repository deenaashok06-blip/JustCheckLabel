/**
 * Copyright (c) 2026 Deena Ashok. All Rights Reserved.
 */
import { motion } from 'motion/react';
import Logo from './Logo';

export default function SplashScreen() {
  return (
    <div className="h-full flex flex-col items-center justify-between bg-white p-6 relative overflow-hidden select-none">
      {/* Ambient Green Glow Backdrop (#1DB954/10) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1.15 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#1DB954]/15 blur-3xl pointer-events-none"
      />

      {/* Top Tag */}
      <div className="w-full pt-4 flex justify-center z-10">
        <motion.span
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 0.6, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-[10px] font-bold text-slate-400 tracking-[0.25em] uppercase"
        >
          AI Ingredient Safety
        </motion.span>
      </div>

      {/* Center Logo Area with Animated Expanding Green Pulse Ripple Rings */}
      <div className="flex flex-col items-center justify-center w-full my-auto py-2 relative z-10">
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 140,
            damping: 18
          }}
          className="relative flex flex-col items-center w-full max-w-[310px] sm:max-w-[330px] mx-auto px-2"
        >
          {/* Animated Expanding Green Pulse Ripple Ring 1 */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0.8 }}
            animate={{ scale: 1.45, opacity: 0 }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeOut"
            }}
            className="absolute top-[20px] left-[15px] sm:left-[22px] w-[90px] h-[90px] rounded-2xl border-2 border-[#1DB954]/40 pointer-events-none"
          />

          {/* Animated Expanding Green Pulse Ripple Ring 2 */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0.6 }}
            animate={{ scale: 1.7, opacity: 0 }}
            transition={{
              duration: 2.2,
              delay: 0.7,
              repeat: Infinity,
              ease: "easeOut"
            }}
            className="absolute top-[20px] left-[15px] sm:left-[22px] w-[90px] h-[90px] rounded-2xl border border-emerald-400/30 pointer-events-none"
          />

          {/* Logo SVG */}
          <Logo className="w-full h-auto drop-shadow-md relative z-10" />
        </motion.div>

        {/* Tagline Pill */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-6 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center gap-2 shadow-sm z-10"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-semibold text-emerald-800 tracking-wide">
            Instant Scan & Toxin Detection
          </span>
        </motion.div>
      </div>

      {/* Bottom Progress Bar */}
      <div className="w-full max-w-xs flex flex-col items-center gap-2.5 pb-6 z-10">
        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-100">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
            className="h-full bg-gradient-to-r from-emerald-500 to-green-400 rounded-full shadow-sm"
          />
        </div>

        <div className="flex items-center justify-between w-full px-1 text-[11px] font-medium text-slate-400">
          <span>Verifying Database...</span>
          <span className="text-emerald-600 font-bold">100% Secure</span>
        </div>
      </div>
    </div>
  );
}


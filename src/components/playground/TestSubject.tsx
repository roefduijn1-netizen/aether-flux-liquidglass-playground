import React from 'react';
import { motion } from 'framer-motion';
import { GlassSettings } from './GlassControls';
import { Fingerprint, Wifi, Battery, Signal } from 'lucide-react';
interface TestSubjectProps {
  settings: GlassSettings;
}
export function TestSubject({ settings }: TestSubjectProps) {
  // Calculate dynamic styles based on settings
  const glassStyle = {
    backdropFilter: `blur(${settings.blur}px) saturate(${settings.saturation}%)`,
    backgroundColor: `rgba(255, 255, 255, ${settings.opacity / 100})`,
    borderRadius: `${settings.roundness}px`,
    borderColor: `rgba(255, 255, 255, ${settings.borderOpacity / 100})`,
    boxShadow: `0 8px 32px 0 rgba(0, 0, 0, ${0.2 + (settings.shadowIntensity || 0) / 100})`,
  };
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="relative w-full max-w-md aspect-[4/3] md:aspect-square flex items-center justify-center"
    >
      {/* The Glass Object */}
      <motion.div
        className="relative w-full h-64 md:h-80 border overflow-hidden transition-all duration-300"
        style={glassStyle}
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      >
        {/* Content inside the glass card to demonstrate transparency */}
        <div className="absolute inset-0 p-6 flex flex-col justify-between text-white">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md">
                <Fingerprint className="w-5 h-5 text-white/90" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-medium text-white/60 uppercase tracking-wider">Access ID</span>
                <span className="text-sm font-bold tracking-wide">AETHER-FLUX</span>
              </div>
            </div>
            <div className="flex gap-2 text-white/60">
              <Signal className="w-4 h-4" />
              <Wifi className="w-4 h-4" />
              <Battery className="w-4 h-4" />
            </div>
          </div>
          {/* Middle Content - Abstract Shapes to show blur */}
          <div className="absolute inset-0 -z-10 flex items-center justify-center overflow-hidden">
             {/* These shapes are BEHIND the glass content but INSIDE the card, 
                 so they are affected by the card's background opacity but NOT the blur 
                 (blur affects what's behind the card itself). 
                 To demonstrate blur, we rely on the background of the page. 
                 However, let's add some internal semi-transparent layers for depth. */}
             <div className="w-32 h-32 rounded-full bg-white/5 blur-2xl absolute top-1/4 left-1/4" />
             <div className="w-40 h-40 rounded-full bg-black/10 blur-xl absolute bottom-1/4 right-1/4" />
          </div>
          {/* Footer */}
          <div className="space-y-4">
            <div className="space-y-1">
              <div className="text-xs text-white/50 uppercase tracking-widest">Subject</div>
              <div className="text-2xl font-display font-bold">Liquid Glass</div>
            </div>
            <div className="flex gap-3">
              <div className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full w-2/3 bg-white/80 rounded-full" />
              </div>
              <div className="h-1 w-8 bg-white/20 rounded-full" />
            </div>
          </div>
        </div>
        {/* Shine effect */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none" />
      </motion.div>
      {/* Floating elements behind the glass to prove transparency/blur */}
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 10, 0]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -z-10 -top-10 -right-10 w-24 h-24 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl"
      />
      <motion.div 
        animate={{ 
          y: [0, 30, 0],
          rotate: [0, -15, 0]
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -z-10 -bottom-8 -left-8 w-20 h-20 bg-gradient-to-tr from-blue-400 to-cyan-400 rounded-full"
      />
    </motion.div>
  );
}
import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { DynamicBackground, BackgroundTheme } from '@/components/backgrounds/DynamicBackground';
import { GlassControls, GlassSettings } from '@/components/playground/GlassControls';
import { TestSubject } from '@/components/playground/TestSubject';
import { motion } from 'framer-motion';
export function HomePage() {
  const [theme, setTheme] = useState<BackgroundTheme>('aurora');
  const [glassSettings, setGlassSettings] = useState<GlassSettings>({
    blur: 16,
    opacity: 10,
    saturation: 110,
    roundness: 24,
    borderOpacity: 20,
    shadowIntensity: 0
  });
  return (
    <AppLayout container={false} className="bg-transparent">
      <div className="relative min-h-screen w-full overflow-hidden flex flex-col">
        {/* Dynamic Background Layer */}
        <DynamicBackground theme={theme} />
        {/* Main Content */}
        <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 lg:p-12 relative z-10">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center mb-12 md:mb-16 space-y-2"
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight drop-shadow-lg">
              Aether Flux
            </h1>
            <p className="text-lg text-white/60 font-light tracking-wide">
              LiquidGlass Playground • iOS 26 Concept
            </p>
          </motion.div>
          {/* Playground Grid */}
          <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center justify-items-center">
            {/* Left Column: Controls */}
            <div className="w-full flex justify-center lg:justify-end">
              <GlassControls 
                settings={glassSettings} 
                onSettingsChange={setGlassSettings}
                currentTheme={theme}
                onThemeChange={setTheme}
              />
            </div>
            {/* Right Column: Preview */}
            <div className="w-full flex justify-center lg:justify-start">
              <TestSubject settings={glassSettings} />
            </div>
          </div>
        </main>
        {/* Footer */}
        <footer className="relative z-10 p-6 text-center">
          <p className="text-white/30 text-xs uppercase tracking-widest">
            Built with ��️ by Aurelia
          </p>
        </footer>
      </div>
    </AppLayout>
  );
}
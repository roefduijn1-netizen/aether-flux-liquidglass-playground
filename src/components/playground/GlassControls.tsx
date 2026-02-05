import React from 'react';
import { LiquidSlider } from '@/components/ui/liquid-slider';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { BackgroundTheme } from '@/components/backgrounds/DynamicBackground';
import { motion } from 'framer-motion';
import { Palette, Layers, Droplets, Maximize, Sun } from 'lucide-react';
export interface GlassSettings {
  blur: number;
  opacity: number;
  saturation: number;
  roundness: number;
  borderOpacity: number;
  shadowIntensity: number;
}
interface GlassControlsProps {
  settings: GlassSettings;
  onSettingsChange: (settings: GlassSettings) => void;
  currentTheme: BackgroundTheme;
  onThemeChange: (theme: BackgroundTheme) => void;
}
export function GlassControls({
  settings,
  onSettingsChange,
  currentTheme,
  onThemeChange
}: GlassControlsProps) {
  const updateSetting = (key: keyof GlassSettings, value: number) => {
    onSettingsChange({ ...settings, [key]: value });
  };
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="w-full max-w-md"
    >
      <div className="glass-panel rounded-3xl p-6 md:p-8 space-y-8">
        <div className="space-y-2">
          <h2 className="text-2xl font-display font-bold text-white tracking-tight">Glass Console</h2>
          <p className="text-white/50 text-sm">Configure material properties</p>
        </div>
        <div className="space-y-6">
          {/* Theme Selector */}
          <div className="space-y-3">
            <Label className="text-white/70 flex items-center gap-2">
              <Palette className="w-4 h-4" /> Background Theme
            </Label>
            <div className="grid grid-cols-3 gap-2">
              {(['aurora', 'neon', 'void'] as const).map((theme) => (
                <button
                  key={theme}
                  onClick={() => onThemeChange(theme)}
                  className={`
                    px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200
                    ${currentTheme === theme
                      ? 'bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.3)]'
                      : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'}
                  `}
                >
                  {theme.charAt(0).toUpperCase() + theme.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div className="h-px bg-white/10" />
          {/* Sliders */}
          <div className="space-y-6">
            <LiquidSlider
              label="Backdrop Blur"
              value={[settings.blur]}
              min={0}
              max={40}
              step={1}
              onValueChange={([v]) => updateSetting('blur', v)}
              valueDisplay={`${settings.blur}px`}
            />
            <LiquidSlider
              label="Opacity"
              value={[settings.opacity]}
              min={0}
              max={100}
              step={1}
              onValueChange={([v]) => updateSetting('opacity', v)}
              valueDisplay={`${settings.opacity}%`}
            />
            <LiquidSlider
              label="Saturation"
              value={[settings.saturation]}
              min={0}
              max={200}
              step={5}
              onValueChange={([v]) => updateSetting('saturation', v)}
              valueDisplay={`${settings.saturation}%`}
            />
            <LiquidSlider
              label="Border Opacity"
              value={[settings.borderOpacity]}
              min={0}
              max={100}
              step={1}
              onValueChange={([v]) => updateSetting('borderOpacity', v)}
              valueDisplay={`${settings.borderOpacity}%`}
            />
            <LiquidSlider
              label="Corner Roundness"
              value={[settings.roundness]}
              min={0}
              max={48}
              step={2}
              onValueChange={([v]) => updateSetting('roundness', v)}
              valueDisplay={`${settings.roundness}px`}
            />
            <LiquidSlider
              label="Shadow Intensity"
              value={[settings.shadowIntensity]}
              min={0}
              max={100}
              step={1}
              onValueChange={([v]) => updateSetting('shadowIntensity', v)}
              valueDisplay={`${settings.shadowIntensity}%`}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
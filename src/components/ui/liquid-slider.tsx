import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
interface LiquidSliderProps extends React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root> {
  label?: string
  valueDisplay?: string | number
}
const LiquidSlider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  LiquidSliderProps
>(({ className, label, valueDisplay, ...props }, ref) => {
  const [isHovered, setIsHovered] = React.useState(false)
  const [isDragging, setIsDragging] = React.useState(false)
  return (
    <div className="w-full space-y-3">
      {(label || valueDisplay) && (
        <div className="flex justify-between items-center px-1">
          {label && (
            <span className="text-sm font-medium text-white/70 tracking-wide">
              {label}
            </span>
          )}
          {valueDisplay && (
            <span className="text-xs font-mono text-white/50 bg-white/5 px-2 py-0.5 rounded-md border border-white/5">
              {valueDisplay}
            </span>
          )}
        </div>
      )}
      <SliderPrimitive.Root
        ref={ref}
        className={cn(
          "relative flex w-full touch-none select-none items-center group",
          className
        )}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
        onPointerDown={() => setIsDragging(true)}
        onPointerUp={() => setIsDragging(false)}
        {...props}
      >
        <SliderPrimitive.Track className="liquid-slider-track">
          <SliderPrimitive.Range className="liquid-slider-range" />
        </SliderPrimitive.Track>
        <SliderPrimitive.Thumb asChild>
          <motion.div
            className="liquid-slider-thumb cursor-grab active:cursor-grabbing"
            animate={{
              scale: isDragging ? 1.2 : isHovered ? 1.1 : 1,
              boxShadow: isDragging 
                ? "0 0 30px rgba(255,255,255,0.8)" 
                : "0 0 20px rgba(255,255,255,0.4)"
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          />
        </SliderPrimitive.Thumb>
      </SliderPrimitive.Root>
    </div>
  )
})
LiquidSlider.displayName = SliderPrimitive.Root.displayName
export { LiquidSlider }
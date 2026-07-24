"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CircuitDiagramProps {
  voltage: number;
  resistanceOhms: number;
  currentOutput: number;
}

export function CircuitDiagram({ voltage, resistanceOhms, currentOutput }: CircuitDiagramProps) {
  const [surge, setSurge] = useState(false);

  // Speed of the current animation (lower duration = faster)
  // Clamp it between 0.5s and 5s
  const duration = Math.max(0.5, Math.min(5, 4 - (currentOutput * 0.35)));
  
  // Decide resistor path based on resistanceOhms (1-20 range)
  let resistorPath = "";
  let resistorColor = "var(--color-primary)";
  
  if (resistanceOhms < 3) {
    // Low resistance: short, mild zig-zags
    resistorPath = "M 200 100 l -20 10 l -20 -20 l -20 20 l -20 -20 l -20 10";
  } else if (resistanceOhms < 8) {
    // Medium resistance: more zig-zags, slightly taller
    resistorPath = "M 200 100 l -15 20 l -15 -40 l -15 40 l -15 -40 l -15 40 l -15 -40 l -10 20";
    resistorColor = "#f59e0b"; // Warning amber
  } else {
    // High resistance: dense, tall zig-zags
    resistorPath = "M 200 100 l -10 30 l -10 -60 l -10 60 l -10 -60 l -10 60 l -10 -60 l -10 60 l -10 -60 l -10 60 l -10 -30";
    resistorColor = "#ef4444"; // Error red
  }

  // To trigger a surge, we would listen to an event or prop change, 
  // but for now we'll just expose a global function or listen for a custom event
  useEffect(() => {
    const handleSurge = () => {
      setSurge(true);
      setTimeout(() => setSurge(false), 1500);
    };
    window.addEventListener("circuit-surge", handleSurge);
    return () => window.removeEventListener("circuit-surge", handleSurge);
  }, []);

  return (
    <div className="relative w-full aspect-[3/2] max-w-lg mx-auto bg-surface-1/30 rounded-xl border border-border flex items-center justify-center p-4 overflow-hidden">
      {/* Background glow based on current */}
      <div 
        className="absolute inset-0 bg-primary/20 blur-[80px] transition-opacity duration-1000"
        style={{ opacity: currentOutput / 10 }}
      />
      
      {surge && (
        <div className="absolute inset-0 bg-white/10 animate-pulse" />
      )}

      <svg viewBox="0 0 300 200" className="w-full h-full drop-shadow-lg">
        {/* Battery */}
        <g transform="translate(10, 80)">
          <rect x="0" y="0" width="30" height="40" rx="4" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground" />
          <rect x="10" y="-4" width="10" height="4" fill="currentColor" className="text-muted-foreground" />
          {/* Positive / Negative symbols */}
          <text x="15" y="15" fontSize="10" textAnchor="middle" fill="currentColor" className="text-muted-foreground">+</text>
          <text x="15" y="32" fontSize="12" textAnchor="middle" fill="currentColor" className="text-muted-foreground">-</text>
        </g>

        {/* Wires Background (static) */}
        <path 
          d="M 25 80 L 25 30 L 270 30 L 270 100 L 200 100 M 100 100 L 25 100" 
          fill="none" 
          stroke="var(--color-border)" 
          strokeWidth="4" 
        />

        {/* Wires Foreground (animated current) */}
        {currentOutput > 0.1 && (
          <motion.path 
            d="M 25 80 L 25 30 L 270 30 L 270 100 L 200 100 M 100 100 L 25 100" 
            fill="none" 
            stroke={surge ? "#fff" : "var(--color-primary)"} 
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="20 40"
            initial={{ strokeDashoffset: 60 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ 
              repeat: Infinity, 
              ease: "linear", 
              duration: surge ? 0.3 : duration 
            }}
          />
        )}

        {/* Resistor Component */}
        <AnimatePresence mode="wait">
          <motion.path
            key={resistorPath}
            d={resistorPath}
            fill="none"
            stroke={resistorColor}
            strokeWidth="4"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            exit={{ pathLength: 0, opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
        </AnimatePresence>

        {/* Data Labels in SVG */}
        <text x="150" y="80" fontSize="12" textAnchor="middle" fill="currentColor" className="text-muted-foreground font-mono">
          {resistanceOhms.toFixed(1)} Ω
        </text>
        <text x="150" y="20" fontSize="12" textAnchor="middle" fill="currentColor" className="text-muted-foreground font-mono">
          {currentOutput.toFixed(2)} A
        </text>
      </svg>
    </div>
  );
}

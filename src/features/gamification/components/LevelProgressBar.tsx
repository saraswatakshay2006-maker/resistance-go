"use client";

import { motion } from "framer-motion";

interface LevelProgressBarProps {
  level: number;
  xp: number;
}

const XP_LEVEL_BASE = 100;
const XP_LEVEL_MULTIPLIER = 1.5;

function calculateProgress(level: number, xp: number) {
  let requiredXpForCurrentLevel = XP_LEVEL_BASE;
  let accumulatedXpForPastLevels = 0;
  
  for (let i = 1; i < level; i++) {
    accumulatedXpForPastLevels += requiredXpForCurrentLevel;
    requiredXpForCurrentLevel = Math.floor(requiredXpForCurrentLevel * XP_LEVEL_MULTIPLIER);
  }
  
  const xpInCurrentLevel = xp - accumulatedXpForPastLevels;
  const progressPercent = Math.min(100, Math.max(0, (xpInCurrentLevel / requiredXpForCurrentLevel) * 100));
  
  return { progressPercent, xpInCurrentLevel, requiredXpForCurrentLevel };
}

export function LevelProgressBar({ level, xp }: LevelProgressBarProps) {
  const { progressPercent, xpInCurrentLevel, requiredXpForCurrentLevel } = calculateProgress(level, xp);

  return (
    <div className="glass-card p-6 flex flex-col gap-4 relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="flex items-center justify-between relative z-10">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Level {level}</h2>
          <p className="text-sm text-muted-foreground">Discipline Rank</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-primary">{xp} <span className="text-sm font-normal text-muted-foreground">Total XP</span></p>
          <p className="text-xs text-muted-foreground">{xpInCurrentLevel} / {requiredXpForCurrentLevel} to Level {level + 1}</p>
        </div>
      </div>

      <div className="relative h-4 w-full bg-surface-2 rounded-full overflow-hidden z-10">
        <motion.div 
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-secondary"
          initial={{ width: 0 }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIi8+PC9zdmc+')] opacity-20" />
      </div>
    </div>
  );
}

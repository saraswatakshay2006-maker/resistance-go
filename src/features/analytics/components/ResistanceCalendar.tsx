"use client";

import { useState } from "react";
import { 
  format, 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  eachDayOfInterval, 
  isSameMonth, 
  isToday, 
  startOfWeek, 
  endOfWeek,
  isSameDay
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";

type CheckIn = {
  id: string;
  created_at: string;
  intensity: number;
  categories: string[];
};

interface ResistanceCalendarProps {
  checkIns: CheckIn[];
}

export function ResistanceCalendar({ checkIns }: ResistanceCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const days = eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  // Helper to get color based on intensity (1-10)
  const getIntensityColor = (intensity: number) => {
    if (intensity === 0) return "bg-surface-1 border-border/50";
    if (intensity <= 3) return "bg-green-500/20 border-green-500/30 text-green-700 dark:text-green-400";
    if (intensity <= 6) return "bg-yellow-500/20 border-yellow-500/30 text-yellow-700 dark:text-yellow-400";
    if (intensity <= 8) return "bg-orange-500/20 border-orange-500/30 text-orange-700 dark:text-orange-400";
    return "bg-red-500/20 border-red-500/30 text-red-700 dark:text-red-400";
  };

  return (
    <div className="bg-surface-0 border border-border/50 rounded-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">{format(currentDate, "MMMM yyyy")}</h2>
        <div className="flex items-center gap-2">
          <button 
            onClick={prevMonth}
            className="p-2 rounded-lg hover:bg-surface-2 transition-colors text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button 
            onClick={() => setCurrentDate(new Date())}
            className="px-3 py-1.5 text-sm font-medium rounded-lg hover:bg-surface-2 transition-colors"
          >
            Today
          </button>
          <button 
            onClick={nextMonth}
            className="p-2 rounded-lg hover:bg-surface-2 transition-colors text-muted-foreground hover:text-foreground"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Days of week */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {weekDays.map((day) => (
          <div key={day} className="text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2">
        {days.map((day, idx) => {
          // Find max intensity check-in for this day
          const dayCheckIns = checkIns.filter(c => isSameDay(new Date(c.created_at), day));
          const maxIntensity = dayCheckIns.length > 0 
            ? Math.max(...dayCheckIns.map(c => c.intensity))
            : 0;

          const isCurrentMonth = isSameMonth(day, monthStart);
          const isCurrentDay = isToday(day);

          return (
            <div
              key={day.toString()}
              className={`
                relative flex flex-col h-24 p-2 rounded-xl border transition-all
                ${isCurrentMonth ? "opacity-100" : "opacity-40 grayscale"}
                ${getIntensityColor(maxIntensity)}
                ${isCurrentDay ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""}
                hover:scale-[1.02] cursor-default
              `}
            >
              <span className={`text-sm font-semibold mb-1 ${maxIntensity === 0 ? "text-muted-foreground" : ""}`}>
                {format(day, "d")}
              </span>
              
              {maxIntensity > 0 && (
                <div className="mt-auto flex flex-col gap-1">
                  <span className="text-xs font-bold">Int: {maxIntensity}</span>
                  <div className="flex gap-0.5 flex-wrap">
                    {dayCheckIns.slice(0,3).map(c => 
                      <div key={c.id} className="w-1.5 h-1.5 rounded-full bg-current opacity-70" title={c.categories.join(", ")} />
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-border/50 flex flex-wrap gap-4 items-center text-xs text-muted-foreground justify-end">
        <span className="font-medium mr-2">Intensity:</span>
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-green-500/20 border border-green-500/30"></div> 1-3 (Low)</div>
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-yellow-500/20 border border-yellow-500/30"></div> 4-6 (Med)</div>
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-orange-500/20 border border-orange-500/30"></div> 7-8 (High)</div>
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-red-500/20 border border-red-500/30"></div> 9-10 (Severe)</div>
      </div>
    </div>
  );
}

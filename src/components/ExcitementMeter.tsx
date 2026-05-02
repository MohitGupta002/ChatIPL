"use client";

import React from "react";
import { Flame } from "lucide-react";

interface ExcitementMeterProps {
  level: number;
}

const getColor = (level: number) => {
  if (level >= 8) return { bar: "from-red-500 to-orange-500", text: "text-red-400", glow: "shadow-red-500/30", label: "🔥 ON FIRE!" };
  if (level >= 6) return { bar: "from-orange-500 to-amber-500", text: "text-orange-400", glow: "shadow-orange-500/20", label: "⚡ Exciting!" };
  if (level >= 4) return { bar: "from-emerald-500 to-green-500", text: "text-emerald-400", glow: "shadow-emerald-500/20", label: "🏏 Steady" };
  return { bar: "from-blue-500 to-cyan-500", text: "text-blue-400", glow: "shadow-blue-500/20", label: "😌 Chill" };
};

export default function ExcitementMeter({ level }: ExcitementMeterProps) {
  const config = getColor(level);

  return (
    <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
      <Flame
        size={14}
        className={`${config.text} ${level >= 8 ? "animate-pulse" : ""}`}
      />
      <div className="flex flex-col gap-0.5">
        <div className="flex items-center gap-1.5">
          <div className="w-16 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className={`h-full rounded-full bg-gradient-to-r ${config.bar} transition-all duration-700 ease-out ${config.glow} shadow-md`}
              style={{ width: `${level * 10}%` }}
            />
          </div>
          <span className={`text-[10px] font-bold ${config.text}`}>
            {level}/10
          </span>
        </div>
        <span className="text-[9px] text-white/30 font-medium hidden sm:block">
          {config.label}
        </span>
      </div>
    </div>
  );
}

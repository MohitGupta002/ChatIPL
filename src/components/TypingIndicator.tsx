"use client";

import React, { useState, useEffect } from "react";

const thinkingMessages = [
  "Analyzing cricket data...",
  "Checking scorecards...",
  "Reviewing player stats...",
  "Consulting the dressing room...",
  "Crunching the numbers...",
  "Spinning some analysis...",
  "Bowling some insights...",
  "Running between the wickets...",
];

export default function TypingIndicator() {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % thinkingMessages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex gap-3 py-2 px-2 animate-message-in">
      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center text-base shadow-lg shadow-emerald-500/20 ring-2 ring-emerald-500/10 flex-shrink-0 animate-pulse">
        🏏
      </div>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-wider mb-1 text-emerald-400/50">
          ChatIPL
        </p>
        <div className="inline-flex items-center gap-2.5 px-4 py-3 rounded-2xl rounded-tl-md bg-white/[0.04] border border-white/[0.06] shadow-lg shadow-black/10">
          <div className="flex gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400/70 animate-bounce [animation-delay:0ms]" />
            <span className="w-2 h-2 rounded-full bg-emerald-400/70 animate-bounce [animation-delay:150ms]" />
            <span className="w-2 h-2 rounded-full bg-emerald-400/70 animate-bounce [animation-delay:300ms]" />
          </div>
          <span className="text-white/30 text-xs transition-all duration-300">
            {thinkingMessages[msgIndex]}
          </span>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useRef, useEffect, useState, useCallback, useMemo } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { Send, Sparkles, Zap, Menu, X, Trash2 } from "lucide-react";
import { quickSuggestions, funFacts } from "@/data/ipl-data";
import iplData from "@/data/iplData.json";
import type { MatchContext } from "@/lib/system-prompt";
import Sidebar from "./Sidebar";
import ChatBubble from "./ChatBubble";
import ExcitementMeter from "./ExcitementMeter";
import TypingIndicator from "./TypingIndicator";

export default function ChatInterface() {
  const [bhopalMode, setBhopalMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentFact, setCurrentFact] = useState(0);
  const [excitement, setExcitement] = useState(5);
  const [input, setInput] = useState("");
  const [selectedMatch, setSelectedMatch] = useState<MatchContext | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Create transport with body that includes bhopalMode + selectedMatch
  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/chat",
        body: { bhopalMode, selectedMatch },
      }),
    [bhopalMode, selectedMatch]
  );

  const { messages, sendMessage, setMessages, status, error } = useChat({
    transport,
    onFinish: ({ message }) => {
      // Extract excitement level from response (AI SDK v6 uses parts)
      const textContent = message.parts
        ?.filter((p): p is { type: "text"; text: string } => p.type === "text")
        .map((p) => p.text)
        .join("") ?? "";
      const excitementMatch = textContent.match(/\[EXCITEMENT:\s*(\d+)\/10\]/i);
      if (excitementMatch) {
        setExcitement(parseInt(excitementMatch[1]));
      }
    },
    onError: (err) => {
      console.error("ChatIPL Error:", err);
    },
  });

  const isLoading = status === "streaming" || status === "submitted";

  // Handle match selection from sidebar
  const handleSelectMatch = useCallback(
    (matchId: string) => {
      const match = iplData.currentMatches.find((m) => m.id === matchId);
      if (match) {
        setSelectedMatch(match as MatchContext);
        setSidebarOpen(false); // close sidebar on mobile
      }
    },
    []
  );

  // Clear match selection
  const handleClearMatch = useCallback(() => {
    setSelectedMatch(null);
  }, []);

  // Clear all chat messages
  const handleClearChat = useCallback(() => {
    setMessages([]);
    setExcitement(5);
  }, [setMessages]);

  // Handle player click from sidebar
  const handleAskAboutPlayer = useCallback(
    (playerName: string) => {
      if (isLoading) return;
      sendMessage({ text: `Tell me about ${playerName}` });
      setSidebarOpen(false);
    },
    [isLoading, sendMessage]
  );

  // Rotate fun facts
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFact((prev) => (prev + 1) % funFacts.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Handle form submission
  const handleFormSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!input.trim() || isLoading) return;
      sendMessage({ text: input });
      setInput("");
    },
    [input, isLoading, sendMessage]
  );

  // Handle suggestion click
  const handleSuggestion = useCallback(
    (suggestion: string) => {
      if (isLoading) return;
      sendMessage({ text: suggestion });
    },
    [isLoading, sendMessage]
  );

  // Handle key press
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (input.trim() && !isLoading) {
        sendMessage({ text: input });
        setInput("");
      }
    }
  };

  const hasMessages = messages.length > 0;

  // Get team info for selected match banner
  const matchTeam1 = selectedMatch
    ? iplData.teams.find((t) => t.short === selectedMatch.team1)
    : null;
  const matchTeam2 = selectedMatch
    ? iplData.teams.find((t) => t.short === selectedMatch.team2)
    : null;

  return (
    <div className="flex h-screen bg-gradient-to-br from-[#0a0e17] via-[#0d1321] to-[#0a1628] overflow-hidden">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:relative z-50 lg:z-auto h-full transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <Sidebar
          bhopalMode={bhopalMode}
          onToggleBhopal={() => setBhopalMode(!bhopalMode)}
          onClose={() => setSidebarOpen(false)}
          selectedMatchId={selectedMatch?.id ?? null}
          onSelectMatch={handleSelectMatch}
          onAskAboutPlayer={handleAskAboutPlayer}
        />
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* Header */}
        <header className="flex items-center justify-between px-4 md:px-6 py-3 border-b border-white/5 bg-[#0d1321]/80 backdrop-blur-xl sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-white/5 text-white/60 transition-colors"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center text-lg shadow-lg shadow-emerald-500/20">
                🏏
              </div>
              <div>
                <h1 className="text-white font-bold text-base tracking-tight">
                  ChatIPL
                </h1>
                <p className="text-[11px] text-emerald-400/80 font-medium">
                  {isLoading ? "Analyzing..." : "AI Cricket Analyst • Online"}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ExcitementMeter level={excitement} />
            {hasMessages && (
              <button
                onClick={handleClearChat}
                className="p-2 rounded-lg hover:bg-white/5 text-white/25 hover:text-red-400/70 transition-all duration-200"
                aria-label="Clear chat"
                title="Clear chat"
              >
                <Trash2 size={16} />
              </button>
            )}
            {bhopalMode && (
              <span className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-500/15 text-orange-400 text-xs font-semibold border border-orange-500/20">
                <Zap size={12} /> Bhopali Mode
              </span>
            )}
          </div>
        </header>

        {/* Current Match Context Banner */}
        {selectedMatch && (
          <div className="px-4 md:px-6 py-2 bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-transparent border-b border-emerald-500/10 animate-fade-in-up">
            <div className="max-w-3xl mx-auto flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 text-xs">
                  {selectedMatch.status === "live" && (
                    <span className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-red-500/20 text-red-400 font-bold text-[10px] uppercase animate-pulse">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                      Live
                    </span>
                  )}
                  {selectedMatch.status === "upcoming" && (
                    <span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 font-bold text-[10px] uppercase">
                      Upcoming
                    </span>
                  )}
                </div>
                <span className="text-white/90 font-semibold text-sm">
                  {matchTeam1?.emoji} {selectedMatch.team1}
                  <span className="text-white/30 mx-1.5">vs</span>
                  {matchTeam2?.emoji} {selectedMatch.team2}
                </span>
                {selectedMatch.status === "live" && selectedMatch.score1 && (
                  <span className="text-emerald-400/80 text-xs hidden sm:inline">
                    • {selectedMatch.score1}
                  </span>
                )}
              </div>
              <button
                onClick={handleClearMatch}
                className="p-1 rounded-md hover:bg-white/5 text-white/30 hover:text-white/60 transition-colors"
                aria-label="Clear match context"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        )}

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto px-4 md:px-6 py-4 scroll-smooth custom-scrollbar">
          {!hasMessages ? (
            /* Welcome Screen */
            <div className="flex flex-col items-center justify-center h-full max-w-2xl mx-auto text-center px-4">
              {/* Animated Logo */}
              <div className="relative mb-6">
                <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-emerald-500 via-green-500 to-teal-600 flex items-center justify-center text-5xl shadow-2xl shadow-emerald-500/30 animate-float">
                  🏏
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-gradient-to-r from-yellow-400 to-amber-500 flex items-center justify-center animate-pulse">
                  <Sparkles size={14} className="text-white" />
                </div>
              </div>

              <h2 className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">
                Welcome to <span className="text-gradient">ChatIPL</span>
              </h2>
              <p className="text-white/50 text-sm md:text-base mb-8 max-w-md leading-relaxed">
                Your AI-powered cricket analyst. Ask me anything about IPL — stats,
                predictions, players, strategies, or just cricket banter! 🔥
              </p>

              {/* Fun Fact Ticker */}
              <div className="w-full max-w-lg mb-8 px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm">
                <p className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-1">
                  💡 Did you know?
                </p>
                <p className="text-white/70 text-sm transition-all duration-500 min-h-[40px]">
                  {funFacts[currentFact]}
                </p>
              </div>

              {/* Quick Suggestions */}
              <div className="w-full max-w-xl">
                <p className="text-white/30 text-xs font-semibold uppercase tracking-wider mb-3">
                  Try asking
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {quickSuggestions.slice(0, 8).map((suggestion, i) => (
                    <button
                      key={i}
                      onClick={() => handleSuggestion(suggestion)}
                      className="suggestion-chip px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] hover:border-emerald-500/30 text-white/60 hover:text-white text-sm hover:shadow-lg hover:shadow-emerald-500/5"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Chat Messages */
            <div className="max-w-3xl mx-auto space-y-1">
              {messages.map((message) => (
                <ChatBubble key={message.id} message={message} />
              ))}
              {isLoading && status === "submitted" && <TypingIndicator />}
              {error && (
                <div className="flex gap-3 py-3 px-2">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center text-base shadow-lg shadow-red-500/20 flex-shrink-0">
                    ⚠️
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold mb-1 text-red-400/50">Error</p>
                    <div className="inline-block px-4 py-3 rounded-2xl rounded-tl-md bg-red-500/10 border border-red-500/20 text-red-300/80 text-sm leading-relaxed">
                      {error.message.includes("API key")
                        ? "🔑 Gemini API key not configured. Add your key to .env.local and restart the server."
                        : `Something went wrong: ${error.message}`}
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Quick suggestions when chatting */}
        {hasMessages && !isLoading && (
          <div className="px-4 md:px-6 pb-1 animate-fade-in-up">
            <div className="max-w-3xl mx-auto overflow-x-auto hide-scrollbar">
              <div className="flex gap-2 pb-2">
                {quickSuggestions.slice(0, 7).map((s, i) => (
                  <button
                    key={i}
                    onClick={() => handleSuggestion(s)}
                    className="suggestion-chip flex-shrink-0 px-3 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.06] hover:border-emerald-500/20 text-white/50 hover:text-white/80 text-xs whitespace-nowrap hover:shadow-md hover:shadow-emerald-500/5"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="px-4 md:px-6 pb-4 pt-2">
          <form
            onSubmit={handleFormSubmit}
            className="max-w-3xl mx-auto relative"
          >
            <div className="relative flex items-end bg-white/[0.04] border border-white/[0.08] rounded-2xl focus-within:border-emerald-500/40 focus-within:bg-white/[0.06] transition-all duration-300 focus-within:shadow-lg focus-within:shadow-emerald-500/5">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={
                  bhopalMode
                    ? "Bhai, kuch pooch le IPL ke baare mein... 🏏"
                    : selectedMatch
                    ? `Ask about ${selectedMatch.team1} vs ${selectedMatch.team2}...`
                    : "Ask me anything about IPL..."
                }
                className="flex-1 bg-transparent text-white placeholder-white/25 px-5 py-3.5 outline-none resize-none text-sm leading-relaxed max-h-32 min-h-[48px]"
                rows={1}
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="m-2 p-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-emerald-500/25 transition-all duration-200 active:scale-90 flex-shrink-0"
                aria-label="Send message"
              >
                <Send size={16} />
              </button>
            </div>
            <p className="text-center text-white/15 text-[10px] mt-2">
              ChatIPL uses Gemini AI • Data is simulated for IPL 2026
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

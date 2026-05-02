"use client";

import React, { useState } from "react";
import {
  Trophy,
  Calendar,
  TrendingUp,
  Zap,
  X,
  ChevronDown,
  ChevronUp,
  Radio,
  Users,
} from "lucide-react";
import { currentMatches, standings, getTeam } from "@/data/ipl-data";
import { getAllTeamRosters, totalPlayers } from "@/data/dataset";

interface SidebarProps {
  bhopalMode: boolean;
  onToggleBhopal: () => void;
  onClose: () => void;
  selectedMatchId: string | null;
  onSelectMatch: (matchId: string) => void;
  onAskAboutPlayer?: (playerName: string) => void;
}

export default function Sidebar({ bhopalMode, onToggleBhopal, onClose, selectedMatchId, onSelectMatch, onAskAboutPlayer }: SidebarProps) {
  const [showStandings, setShowStandings] = useState(false);
  const [showPlayers, setShowPlayers] = useState(false);
  const [expandedTeam, setExpandedTeam] = useState<string | null>(null);
  const teamRosters = getAllTeamRosters();

  // Deterministic date formatter (no locale dependency = no hydration mismatch)
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const formatDate = (dateStr: string) => {
    const parts = dateStr.split("-");
    const day = parseInt(parts[2]);
    const month = months[parseInt(parts[1]) - 1];
    return `${day} ${month}`;
  };

  const liveMatches = currentMatches.filter((m) => m.status === "live");
  const upcomingMatches = currentMatches.filter((m) => m.status === "upcoming");
  const completedMatches = currentMatches.filter((m) => m.status === "completed");

  return (
    <aside className="w-[300px] h-full bg-[#0b0f1a]/95 backdrop-blur-2xl border-r border-white/[0.06] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center text-base shadow-lg shadow-emerald-500/20">
            🏏
          </div>
          <div>
            <h2 className="text-white font-bold text-sm tracking-tight">IPL 2026</h2>
            <p className="text-emerald-400/70 text-[10px] font-medium">Season Dashboard</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="lg:hidden p-1.5 rounded-lg hover:bg-white/5 text-white/40 transition-colors"
          aria-label="Close sidebar"
        >
          <X size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar px-4 py-4 space-y-5">
        {/* Live Matches */}
        {liveMatches.length > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-3">
              <Radio size={14} className="text-red-400 animate-pulse" />
              <h3 className="text-xs font-bold text-red-400 uppercase tracking-wider">Live Now</h3>
            </div>
            {liveMatches.map((match) => {
              const t1 = getTeam(match.team1);
              const t2 = getTeam(match.team2);
              const isSelected = selectedMatchId === match.id;
              return (
                <button
                  key={match.id}
                  onClick={() => onSelectMatch(match.id)}
                  className={`w-full text-left p-3 rounded-xl mb-2 relative overflow-hidden transition-all duration-200 ${
                    isSelected
                      ? "bg-gradient-to-br from-red-500/15 to-emerald-500/10 border-2 border-emerald-500/40 shadow-lg shadow-emerald-500/10"
                      : "bg-gradient-to-br from-red-500/10 to-red-500/5 border border-red-500/20 hover:border-red-500/40"
                  }`}
                >
                  <div className="absolute top-2 right-2 flex items-center gap-1">
                    {isSelected ? (
                      <span className="text-[9px] text-emerald-400 font-bold px-1.5 py-0.5 rounded bg-emerald-500/20">Viewing</span>
                    ) : (
                      <>
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                        <span className="text-[10px] text-red-400 font-bold">LIVE</span>
                      </>
                    )}
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{t1?.logo}</span>
                      <span className="text-white text-xs font-bold">{match.team1}</span>
                      <span className="text-white/40 text-[10px] ml-auto">{match.score1}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{t2?.logo}</span>
                      <span className="text-white text-xs font-bold">{match.team2}</span>
                      <span className="text-emerald-400/60 text-[10px] ml-auto">{match.score2}</span>
                    </div>
                  </div>
                  <p className="text-white/30 text-[10px] mt-2 truncate">{match.venue}</p>
                </button>
              );
            })}
          </section>
        )}

        {/* Upcoming Matches */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <Calendar size={14} className="text-emerald-400" />
            <h3 className="text-xs font-bold text-white/50 uppercase tracking-wider">Upcoming</h3>
          </div>
          <div className="space-y-2">
            {upcomingMatches.map((match) => {
              const t1 = getTeam(match.team1);
              const t2 = getTeam(match.team2);
              const isSelected = selectedMatchId === match.id;
              return (
                <button
                  key={match.id}
                  onClick={() => onSelectMatch(match.id)}
                  className={`w-full text-left p-3 rounded-xl transition-all group ${
                    isSelected
                      ? "bg-emerald-500/10 border-2 border-emerald-500/40 shadow-lg shadow-emerald-500/10"
                      : "bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:border-emerald-500/15"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm">{t1?.logo}</span>
                      <span className="text-white text-xs font-semibold">{match.team1}</span>
                      <span className="text-white/20 text-xs mx-1">vs</span>
                      <span className="text-sm">{t2?.logo}</span>
                      <span className="text-white text-xs font-semibold">{match.team2}</span>
                    </div>
                    {isSelected && (
                      <span className="text-[9px] text-emerald-400 font-bold px-1.5 py-0.5 rounded bg-emerald-500/20">Viewing</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-white/30">
                    <span suppressHydrationWarning>{formatDate(match.date)}</span>
                    <span>•</span>
                    <span>{match.time}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Recent Results */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <Trophy size={14} className="text-amber-400" />
            <h3 className="text-xs font-bold text-white/50 uppercase tracking-wider">Recent Results</h3>
          </div>
          <div className="space-y-2">
            {completedMatches.slice(0, 3).map((match) => {
              const t1 = getTeam(match.team1);
              const t2 = getTeam(match.team2);
              return (
                <div
                  key={match.id}
                  className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-sm">{t1?.logo}</span>
                    <span className="text-white/70 text-[10px]">{match.score1}</span>
                    <span className="text-white/20 text-[10px] mx-0.5">vs</span>
                    <span className="text-sm">{t2?.logo}</span>
                    <span className="text-white/70 text-[10px]">{match.score2}</span>
                  </div>
                  <p className="text-emerald-400/70 text-[10px] font-medium">{match.result}</p>
                  {match.motm && (
                    <p className="text-amber-400/50 text-[10px] mt-0.5">⭐ MOTM: {match.motm}</p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Points Table */}
        <section>
          <button
            onClick={() => setShowStandings(!showStandings)}
            className="flex items-center gap-2 mb-3 w-full group"
          >
            <TrendingUp size={14} className="text-blue-400" />
            <h3 className="text-xs font-bold text-white/50 uppercase tracking-wider group-hover:text-white/70 transition-colors">
              Points Table
            </h3>
            {showStandings ? (
              <ChevronUp size={14} className="text-white/30 ml-auto" />
            ) : (
              <ChevronDown size={14} className="text-white/30 ml-auto" />
            )}
          </button>

          {showStandings && (
            <div className="rounded-xl bg-white/[0.02] border border-white/[0.05] overflow-hidden">
              <table className="w-full text-[10px]">
                <thead>
                  <tr className="border-b border-white/[0.06]">
                    <th className="text-left text-white/30 font-semibold px-3 py-2">#</th>
                    <th className="text-left text-white/30 font-semibold px-2 py-2">Team</th>
                    <th className="text-center text-white/30 font-semibold px-1 py-2">P</th>
                    <th className="text-center text-white/30 font-semibold px-1 py-2">W</th>
                    <th className="text-center text-white/30 font-semibold px-1 py-2">NRR</th>
                    <th className="text-center text-white/30 font-semibold px-2 py-2">Pts</th>
                  </tr>
                </thead>
                <tbody>
                  {standings.map((s, i) => {
                    const team = getTeam(s.team);
                    const isQualified = i < 4;
                    return (
                      <tr
                        key={s.team}
                        className={`border-b border-white/[0.03] ${
                          isQualified ? "bg-emerald-500/[0.03]" : ""
                        }`}
                      >
                        <td className="px-3 py-1.5 text-white/30">{i + 1}</td>
                        <td className="px-2 py-1.5">
                          <span className="flex items-center gap-1.5">
                            <span className="text-xs">{team?.logo}</span>
                            <span className={`font-semibold ${isQualified ? "text-emerald-400/80" : "text-white/50"}`}>
                              {s.team}
                            </span>
                          </span>
                        </td>
                        <td className="text-center text-white/40 px-1 py-1.5">{s.played}</td>
                        <td className="text-center text-white/40 px-1 py-1.5">{s.won}</td>
                        <td className={`text-center px-1 py-1.5 ${parseFloat(s.nrr) >= 0 ? "text-emerald-400/60" : "text-red-400/60"}`}>
                          {s.nrr}
                        </td>
                        <td className="text-center text-white font-bold px-2 py-1.5">{s.points}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Players Browser */}
        <section>
          <button
            onClick={() => setShowPlayers(!showPlayers)}
            className="flex items-center gap-2 mb-3 w-full group"
          >
            <Users size={14} className="text-purple-400" />
            <h3 className="text-xs font-bold text-white/50 uppercase tracking-wider group-hover:text-white/70 transition-colors">
              Players
            </h3>
            <span className="text-[9px] text-white/20 bg-white/[0.04] px-1.5 py-0.5 rounded-full">{totalPlayers}</span>
            {showPlayers ? (
              <ChevronUp size={14} className="text-white/30 ml-auto" />
            ) : (
              <ChevronDown size={14} className="text-white/30 ml-auto" />
            )}
          </button>

          {showPlayers && (
            <div className="space-y-1.5 max-h-[300px] overflow-y-auto custom-scrollbar">
              {teamRosters.map((roster) => {
                const team = getTeam(roster.team);
                const isExpanded = expandedTeam === roster.team;
                return (
                  <div key={roster.team}>
                    <button
                      onClick={() => setExpandedTeam(isExpanded ? null : roster.team)}
                      className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] border border-white/[0.04] transition-all text-left"
                    >
                      <span className="flex items-center gap-1.5">
                        <span className="text-xs">{team?.logo}</span>
                        <span className="text-white/70 text-[11px] font-semibold">{roster.team}</span>
                        <span className="text-white/20 text-[9px]">({roster.players.length})</span>
                      </span>
                      {isExpanded ? <ChevronUp size={12} className="text-white/20" /> : <ChevronDown size={12} className="text-white/20" />}
                    </button>
                    {isExpanded && (
                      <div className="mt-1 ml-2 space-y-0.5 animate-fade-in-up">
                        {roster.players.map((p) => (
                          <button
                            key={p.name}
                            onClick={(e) => { e.stopPropagation(); onAskAboutPlayer?.(p.name); }}
                            className="w-full text-left flex items-center gap-2 px-2.5 py-1.5 rounded-md hover:bg-emerald-500/10 hover:border-emerald-500/20 border border-transparent transition-all group/player cursor-pointer"
                          >
                            <span className="text-[10px] text-white/20">•</span>
                            <span className="text-[11px] text-white/60 group-hover/player:text-white/90 transition-colors truncate">{p.name}</span>
                            <span className="text-[9px] text-white/15 group-hover/player:text-white/30 ml-auto flex-shrink-0">
                              {p.role === "Batting" ? "🏏" : p.role === "Bowling" ? "🎯" : "⚡"}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Bhopal Mode Toggle */}
      <div className="px-4 py-3 border-t border-white/[0.06]">
        <button
          onClick={onToggleBhopal}
          className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl transition-all duration-300 ${
            bhopalMode
              ? "bg-gradient-to-r from-orange-500/20 to-amber-500/20 border border-orange-500/30 shadow-lg shadow-orange-500/10"
              : "bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06]"
          }`}
        >
          <div className="flex items-center gap-2">
            <Zap
              size={16}
              className={bhopalMode ? "text-orange-400" : "text-white/30"}
            />
            <span
              className={`text-xs font-semibold ${
                bhopalMode ? "text-orange-300" : "text-white/40"
              }`}
            >
              Bhopal Fan Mode
            </span>
          </div>
          <div
            className={`w-9 h-5 rounded-full transition-all duration-300 relative ${
              bhopalMode ? "bg-orange-500" : "bg-white/10"
            }`}
          >
            <div
              className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-md transition-all duration-300 ${
                bhopalMode ? "left-[18px]" : "left-0.5"
              }`}
            />
          </div>
        </button>
      </div>
    </aside>
  );
}

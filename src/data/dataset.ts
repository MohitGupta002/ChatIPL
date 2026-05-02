// ─── Real IPL Dataset Utilities ────────────────────────────────
// Provides typed access to 182 real players from the IPL dataset.

import dataset from "./players-dataset.json";

export interface PlayerData {
  name: string;
  country: string;
  team: string;
  teamFull: string;
  age: number;
  role: string;
  captainExp: number;
  price: string;
  batting: {
    mat: number; inns: number; runs: number; bf: number; hs: string;
    avg: number; sr: number; fours: number; sixes: number;
    fifties: number; hundreds: number; ducks: number;
  };
  bowling: {
    inns: number; balls: number; runs: number; wkts: number;
    avg: number; econ: number; sr: number; fourW: number; fiveW: number;
  };
}

export const allPlayers: PlayerData[] = dataset.players as PlayerData[];
export const totalPlayers = dataset.totalPlayers;

// ── Lookup Helpers ──

export function findPlayerByName(query: string): PlayerData | undefined {
  const q = query.toLowerCase().trim();
  // Exact match first
  const exact = allPlayers.find((p) => p.name.toLowerCase() === q);
  if (exact) return exact;
  // Partial match
  return allPlayers.find(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.name
        .split(" ")
        .some((part) => part.toLowerCase() === q)
  );
}

export function getPlayersByTeam(teamShort: string): PlayerData[] {
  return allPlayers.filter((p) => p.team === teamShort);
}

export function getPlayersByRole(role: string): PlayerData[] {
  return allPlayers.filter(
    (p) => p.role.toLowerCase() === role.toLowerCase()
  );
}

// ── Top Performers ──

export function getTopBatsmen(n = 10): PlayerData[] {
  return [...allPlayers]
    .filter((p) => p.batting.runs > 0)
    .sort((a, b) => b.batting.runs - a.batting.runs)
    .slice(0, n);
}

export function getTopBowlers(n = 10): PlayerData[] {
  return [...allPlayers]
    .filter((p) => p.bowling.wkts > 0)
    .sort((a, b) => b.bowling.wkts - a.bowling.wkts)
    .slice(0, n);
}

export function getMostExpensive(n = 10): PlayerData[] {
  return [...allPlayers]
    .filter((p) => p.price)
    .sort((a, b) => parsePrice(b.price) - parsePrice(a.price))
    .slice(0, n);
}

function parsePrice(price: string): number {
  if (!price) return 0;
  const cleaned = price.toLowerCase().replace(/\s/g, "");
  if (cleaned.includes("cr")) return parseFloat(cleaned) * 100;
  if (cleaned.includes("lakh") || cleaned.includes("l"))
    return parseFloat(cleaned);
  return parseFloat(cleaned) || 0;
}

// ── Context for System Prompt ──

export function getDatasetSummary(): string {
  const topBats = getTopBatsmen(5);
  const topBowls = getTopBowlers(5);

  let summary = `\n## REAL IPL PLAYER DATABASE (${totalPlayers} players)\n`;
  summary += `\n### Top Run Scorers:\n`;
  topBats.forEach((p, i) => {
    summary += `${i + 1}. ${p.name} (${p.team}) — ${p.batting.runs} runs | Avg: ${p.batting.avg} | SR: ${p.batting.sr} | HS: ${p.batting.hs} | 50s: ${p.batting.fifties} | 100s: ${p.batting.hundreds}\n`;
  });
  summary += `\n### Top Wicket Takers:\n`;
  topBowls.forEach((p, i) => {
    summary += `${i + 1}. ${p.name} (${p.team}) — ${p.bowling.wkts} wkts | Avg: ${p.bowling.avg} | Econ: ${p.bowling.econ} | SR: ${p.bowling.sr}\n`;
  });

  return summary;
}

export function getPlayerContextForPrompt(playerName: string): string {
  const player = findPlayerByName(playerName);
  if (!player) return "";

  let ctx = `\nDETAILED STATS for ${player.name}:\n`;
  ctx += `Team: ${player.teamFull} (${player.team}) | Role: ${player.role} | Age: ${player.age} | Country: ${player.country} | Price: ${player.price}\n`;
  ctx += `BATTING: ${player.batting.mat} matches, ${player.batting.runs} runs, Avg ${player.batting.avg}, SR ${player.batting.sr}, HS ${player.batting.hs}, 4s: ${player.batting.fours}, 6s: ${player.batting.sixes}, 50s: ${player.batting.fifties}, 100s: ${player.batting.hundreds}\n`;
  if (player.bowling.wkts > 0) {
    ctx += `BOWLING: ${player.bowling.wkts} wkts, Avg ${player.bowling.avg}, Econ ${player.bowling.econ}, SR ${player.bowling.sr}\n`;
  }
  return ctx;
}

// ── Team Roster for Sidebar ──

export interface TeamRoster {
  team: string;
  teamFull: string;
  players: { name: string; role: string; country: string }[];
}

export function getAllTeamRosters(): TeamRoster[] {
  const teams = [
    "CSK", "MI", "RCB", "KKR", "DC", "RR", "PK", "SRH", "GT", "LSG",
  ];
  const teamFullNames: Record<string, string> = {
    CSK: "Chennai Super Kings", MI: "Mumbai Indians",
    RCB: "Royal Challengers Bengaluru", KKR: "Kolkata Knight Riders",
    DC: "Delhi Capitals", RR: "Rajasthan Royals",
    PK: "Punjab Kings", SRH: "Sunrisers Hyderabad",
    GT: "Gujarat Titans", LSG: "Lucknow Super Giants",
  };

  return teams.map((t) => ({
    team: t,
    teamFull: teamFullNames[t] || t,
    players: getPlayersByTeam(t).map((p) => ({
      name: p.name, role: p.role, country: p.country,
    })),
  }));
}

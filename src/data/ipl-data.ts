// ─── Mock IPL 2026 Data ───────────────────────────────────────────────
// Rich dataset for Gemini to use when answering fan questions

export interface Team {
  id: string;
  name: string;
  shortName: string;
  color: string;
  logo: string;
  captain: string;
  homeGround: string;
  titles: number;
}

export interface Player {
  name: string;
  team: string;
  role: "Batsman" | "Bowler" | "All-Rounder" | "Wicket-Keeper";
  country: string;
  runs?: number;
  wickets?: number;
  strikeRate?: number;
  economy?: number;
  matches: number;
}

export interface Match {
  id: string;
  team1: string;
  team2: string;
  venue: string;
  date: string;
  time: string;
  status: "live" | "upcoming" | "completed";
  score1?: string;
  score2?: string;
  result?: string;
  motm?: string;
}

export interface Standing {
  team: string;
  played: number;
  won: number;
  lost: number;
  nrr: string;
  points: number;
}

export const teams: Team[] = [
  {
    id: "csk",
    name: "Chennai Super Kings",
    shortName: "CSK",
    color: "#FFFF00",
    logo: "🦁",
    captain: "Ruturaj Gaikwad",
    homeGround: "MA Chidambaram Stadium",
    titles: 5,
  },
  {
    id: "mi",
    name: "Mumbai Indians",
    shortName: "MI",
    color: "#004BA0",
    logo: "🔵",
    captain: "Hardik Pandya",
    homeGround: "Wankhede Stadium",
    titles: 5,
  },
  {
    id: "rcb",
    name: "Royal Challengers Bengaluru",
    shortName: "RCB",
    color: "#EC1C24",
    logo: "🔴",
    captain: "Rajat Patidar",
    homeGround: "M. Chinnaswamy Stadium",
    titles: 1,
  },
  {
    id: "kkr",
    name: "Kolkata Knight Riders",
    shortName: "KKR",
    color: "#3A225D",
    logo: "💜",
    captain: "Venkatesh Iyer",
    homeGround: "Eden Gardens",
    titles: 3,
  },
  {
    id: "dc",
    name: "Delhi Capitals",
    shortName: "DC",
    color: "#17479E",
    logo: "🔷",
    captain: "KL Rahul",
    homeGround: "Arun Jaitley Stadium",
    titles: 0,
  },
  {
    id: "rr",
    name: "Rajasthan Royals",
    shortName: "RR",
    color: "#EA1A85",
    logo: "👑",
    captain: "Sanju Samson",
    homeGround: "Sawai Mansingh Stadium",
    titles: 1,
  },
  {
    id: "pbks",
    name: "Punjab Kings",
    shortName: "PBKS",
    color: "#ED1B24",
    logo: "🦁",
    captain: "Shreyas Iyer",
    homeGround: "PCA Stadium, Mohali",
    titles: 0,
  },
  {
    id: "srh",
    name: "Sunrisers Hyderabad",
    shortName: "SRH",
    color: "#FF822A",
    logo: "🌅",
    captain: "Pat Cummins",
    homeGround: "Rajiv Gandhi Intl. Stadium",
    titles: 1,
  },
  {
    id: "gt",
    name: "Gujarat Titans",
    shortName: "GT",
    color: "#1C1C2B",
    logo: "⚡",
    captain: "Shubman Gill",
    homeGround: "Narendra Modi Stadium",
    titles: 1,
  },
  {
    id: "lsg",
    name: "Lucknow Super Giants",
    shortName: "LSG",
    color: "#ACE5F3",
    logo: "🐘",
    captain: "Rishabh Pant",
    homeGround: "BRSABV Ekana Stadium",
    titles: 0,
  },
];

export const topPlayers: Player[] = [
  { name: "Virat Kohli", team: "RCB", role: "Batsman", country: "India", runs: 589, strikeRate: 148.2, matches: 12 },
  { name: "Sunil Narine", team: "KKR", role: "All-Rounder", country: "West Indies", runs: 410, wickets: 14, strikeRate: 182.5, economy: 6.8, matches: 12 },
  { name: "Jasprit Bumrah", team: "MI", role: "Bowler", country: "India", wickets: 19, economy: 6.2, matches: 11 },
  { name: "Ruturaj Gaikwad", team: "CSK", role: "Batsman", country: "India", runs: 502, strikeRate: 138.4, matches: 12 },
  { name: "Rashid Khan", team: "GT", role: "Bowler", country: "Afghanistan", wickets: 17, economy: 6.5, matches: 12 },
  { name: "Jos Buttler", team: "RR", role: "Wicket-Keeper", country: "England", runs: 465, strikeRate: 155.0, matches: 11 },
  { name: "Shubman Gill", team: "GT", role: "Batsman", country: "India", runs: 478, strikeRate: 142.8, matches: 12 },
  { name: "Rishabh Pant", team: "LSG", role: "Wicket-Keeper", country: "India", runs: 432, strikeRate: 162.5, matches: 11 },
  { name: "Ravindra Jadeja", team: "CSK", role: "All-Rounder", country: "India", runs: 285, wickets: 12, strikeRate: 145.0, economy: 7.2, matches: 12 },
  { name: "Travis Head", team: "SRH", role: "Batsman", country: "Australia", runs: 520, strikeRate: 171.3, matches: 12 },
  { name: "Yuzvendra Chahal", team: "PBKS", role: "Bowler", country: "India", wickets: 16, economy: 7.1, matches: 12 },
  { name: "KL Rahul", team: "DC", role: "Batsman", country: "India", runs: 445, strikeRate: 132.5, matches: 12 },
  { name: "Pat Cummins", team: "SRH", role: "Bowler", country: "Australia", wickets: 15, economy: 7.8, matches: 11 },
  { name: "Shreyas Iyer", team: "PBKS", role: "Batsman", country: "India", runs: 398, strikeRate: 136.8, matches: 12 },
  { name: "Heinrich Klaasen", team: "SRH", role: "Wicket-Keeper", country: "South Africa", runs: 488, strikeRate: 176.8, matches: 12 },
  { name: "Sanju Samson", team: "RR", role: "Wicket-Keeper", country: "India", runs: 412, strikeRate: 148.5, matches: 12 },
  { name: "Hardik Pandya", team: "MI", role: "All-Rounder", country: "India", runs: 320, wickets: 10, strikeRate: 152.0, economy: 8.2, matches: 11 },
  { name: "MS Dhoni", team: "CSK", role: "Wicket-Keeper", country: "India", runs: 180, strikeRate: 165.0, matches: 10 },
];

export const currentMatches: Match[] = [
  {
    id: "m1",
    team1: "CSK",
    team2: "MI",
    venue: "Wankhede Stadium, Mumbai",
    date: "2026-05-02",
    time: "19:30 IST",
    status: "live",
    score1: "182/4 (18.2 ov)",
    score2: "Batting",
  },
  {
    id: "m2",
    team1: "RCB",
    team2: "KKR",
    venue: "M. Chinnaswamy Stadium, Bengaluru",
    date: "2026-05-03",
    time: "15:30 IST",
    status: "upcoming",
  },
  {
    id: "m3",
    team1: "DC",
    team2: "RR",
    venue: "Arun Jaitley Stadium, Delhi",
    date: "2026-05-03",
    time: "19:30 IST",
    status: "upcoming",
  },
  {
    id: "m4",
    team1: "GT",
    team2: "SRH",
    venue: "Narendra Modi Stadium, Ahmedabad",
    date: "2026-05-04",
    time: "19:30 IST",
    status: "upcoming",
  },
  {
    id: "m5",
    team1: "PBKS",
    team2: "LSG",
    venue: "PCA Stadium, Mohali",
    date: "2026-05-04",
    time: "15:30 IST",
    status: "upcoming",
  },
  {
    id: "m6",
    team1: "SRH",
    team2: "CSK",
    venue: "Rajiv Gandhi Intl. Stadium, Hyderabad",
    date: "2026-05-01",
    time: "19:30 IST",
    status: "completed",
    score1: "195/6 (20 ov)",
    score2: "198/3 (19.2 ov)",
    result: "CSK won by 7 wickets",
    motm: "Ruturaj Gaikwad",
  },
  {
    id: "m7",
    team1: "MI",
    team2: "RCB",
    venue: "Wankhede Stadium, Mumbai",
    date: "2026-04-30",
    time: "19:30 IST",
    status: "completed",
    score1: "214/5 (20 ov)",
    score2: "210/8 (20 ov)",
    result: "MI won by 4 runs",
    motm: "Suryakumar Yadav",
  },
  {
    id: "m8",
    team1: "KKR",
    team2: "GT",
    venue: "Eden Gardens, Kolkata",
    date: "2026-04-29",
    time: "19:30 IST",
    status: "completed",
    score1: "178/7 (20 ov)",
    score2: "179/4 (18.4 ov)",
    result: "GT won by 6 wickets",
    motm: "Shubman Gill",
  },
];

export const standings: Standing[] = [
  { team: "CSK", played: 12, won: 9, lost: 3, nrr: "+0.825", points: 18 },
  { team: "SRH", played: 12, won: 8, lost: 4, nrr: "+0.712", points: 16 },
  { team: "KKR", played: 12, won: 8, lost: 4, nrr: "+0.548", points: 16 },
  { team: "GT", played: 12, won: 7, lost: 5, nrr: "+0.320", points: 14 },
  { team: "RR", played: 12, won: 6, lost: 6, nrr: "+0.115", points: 12 },
  { team: "RCB", played: 12, won: 6, lost: 6, nrr: "-0.082", points: 12 },
  { team: "MI", played: 11, won: 5, lost: 6, nrr: "-0.150", points: 10 },
  { team: "DC", played: 12, won: 5, lost: 7, nrr: "-0.340", points: 10 },
  { team: "LSG", played: 11, won: 4, lost: 7, nrr: "-0.625", points: 8 },
  { team: "PBKS", played: 12, won: 2, lost: 10, nrr: "-1.280", points: 4 },
];

export const iplRecords = {
  mostRuns: { player: "Virat Kohli", runs: 8004, matches: 252 },
  mostWickets: { player: "Yuzvendra Chahal", wickets: 205, matches: 160 },
  highestScore: { player: "Chris Gayle", score: "175*", against: "PWI", year: 2013 },
  bestBowling: { player: "Alzarri Joseph", figures: "6/12", against: "SRH", year: 2019 },
  mostSixes: { player: "Chris Gayle", sixes: 357 },
  mostCenturies: { player: "Virat Kohli", centuries: 8 },
  fastestFifty: { player: "Pat Cummins", balls: 14, against: "MI", year: 2024 },
  highestTeamTotal: { team: "RCB", score: "263/5", against: "PWI", year: 2013 },
  lowestTeamTotal: { team: "RCB", score: "49", against: "KKR", year: 2017 },
  mostTitles: [
    { team: "CSK", titles: 5 },
    { team: "MI", titles: 5 },
    { team: "KKR", titles: 3 },
  ],
};

// Quick suggestion chips for the chat
export const quickSuggestions = [
  "🧡 Who's the Orange Cap holder?",
  "💜 Purple Cap leader?",
  "🔥 Today's live match update",
  "📊 Compare Kohli vs Head",
  "💥 Who hit the most sixes?",
  "🎯 Best bowler this season?",
  "🦁 Tell me about CSK",
  "⭐ MS Dhoni's IPL stats",
  "🏟️ Upcoming matches",
  "🎲 Who will win today?",
  "💰 Most expensive players",
  "🏆 Show me the points table",
];

// Fun facts for idle state
export const funFacts = [
  "🏏 Virat Kohli has scored the most runs in IPL history with 8000+ runs!",
  "🔥 The highest team total in IPL is 263/5 by RCB against PWI in 2013!",
  "💔 RCB also holds the record for the lowest total — 49 all out against KKR in 2017!",
  "🎯 Jasprit Bumrah's economy of 6.2 this season is insanely good for T20s!",
  "👑 MS Dhoni has led CSK to 5 IPL titles — the most successful captain ever!",
  "⚡ Pat Cummins scored the fastest fifty in IPL history — just 14 balls!",
  "🌍 Players from 15+ countries play in the IPL every season!",
  "💰 The IPL is the richest cricket league in the world, valued at over $16 billion!",
];

// Get team data by short name
export function getTeam(shortName: string): Team | undefined {
  return teams.find((t) => t.shortName === shortName);
}

// Get full serialized data for AI context
export function getIPLContext(): string {
  return `
=== IPL 2026 SEASON DATA ===

POINTS TABLE:
${standings.map((s, i) => `${i + 1}. ${s.team} | P:${s.played} W:${s.won} L:${s.lost} NRR:${s.nrr} Pts:${s.points}`).join("\n")}

TOP PERFORMERS:
Orange Cap: Virat Kohli (RCB) - 589 runs, SR: 148.2
Purple Cap: Jasprit Bumrah (MI) - 19 wickets, Econ: 6.2

TOP BATTERS THIS SEASON:
${topPlayers.filter(p => p.runs).sort((a, b) => (b.runs || 0) - (a.runs || 0)).slice(0, 8).map(p => `- ${p.name} (${p.team}): ${p.runs} runs, SR: ${p.strikeRate}`).join("\n")}

TOP BOWLERS THIS SEASON:
${topPlayers.filter(p => p.wickets).sort((a, b) => (b.wickets || 0) - (a.wickets || 0)).slice(0, 6).map(p => `- ${p.name} (${p.team}): ${p.wickets} wickets, Econ: ${p.economy}`).join("\n")}

CURRENT/RECENT MATCHES:
${currentMatches.map(m => {
  if (m.status === "live") return `🔴 LIVE: ${m.team1} ${m.score1} vs ${m.team2} at ${m.venue}`;
  if (m.status === "completed") return `✅ ${m.result} | ${m.team1} ${m.score1} vs ${m.team2} ${m.score2} | MOTM: ${m.motm}`;
  return `📅 UPCOMING: ${m.team1} vs ${m.team2} | ${m.date} ${m.time} | ${m.venue}`;
}).join("\n")}

ALL-TIME IPL RECORDS:
- Most Runs: ${iplRecords.mostRuns.player} (${iplRecords.mostRuns.runs} runs in ${iplRecords.mostRuns.matches} matches)
- Most Wickets: ${iplRecords.mostWickets.player} (${iplRecords.mostWickets.wickets} wickets in ${iplRecords.mostWickets.matches} matches)
- Highest Individual Score: ${iplRecords.highestScore.player} - ${iplRecords.highestScore.score} vs ${iplRecords.highestScore.against} (${iplRecords.highestScore.year})
- Best Bowling: ${iplRecords.bestBowling.player} - ${iplRecords.bestBowling.figures} vs ${iplRecords.bestBowling.against} (${iplRecords.bestBowling.year})
- Most Sixes: ${iplRecords.mostSixes.player} (${iplRecords.mostSixes.sixes})
- Most Centuries: ${iplRecords.mostCenturies.player} (${iplRecords.mostCenturies.centuries})
- Fastest Fifty: ${iplRecords.fastestFifty.player} (${iplRecords.fastestFifty.balls} balls)
- Highest Team Total: ${iplRecords.highestTeamTotal.team} ${iplRecords.highestTeamTotal.score} vs ${iplRecords.highestTeamTotal.against} (${iplRecords.highestTeamTotal.year})
- Lowest Team Total: ${iplRecords.lowestTeamTotal.team} ${iplRecords.lowestTeamTotal.score} vs ${iplRecords.lowestTeamTotal.against} (${iplRecords.lowestTeamTotal.year})

TEAMS:
${teams.map(t => `- ${t.name} (${t.shortName}) | Captain: ${t.captain} | Home: ${t.homeGround} | Titles: ${t.titles}`).join("\n")}
  `.trim();
}

// ─── Mock Response Handler ─────────────────────────────────────
// Keyword-based cricket commentator responses using REAL + mock IPL data.
// Fallback when Gemini API is unavailable.

import iplData from "@/data/iplData.json";
import { findPlayerByName, getTopBatsmen, getTopBowlers, allPlayers, type PlayerData } from "@/data/dataset";

// ── Generic fun replies for no-match ──
const genericReplies = [
  `🏏 That's an interesting question! I have data on **${allPlayers.length} IPL players** — ask me about any of them! Try "Tell me about Virat Kohli" or "Who has the most sixes?"`,
  `🎯 Hmm, let me redirect that one! I can tell you about any of the **${allPlayers.length} players** in my database. Try asking about **Kohli's stats**, **today's score**, or **who will win**!`,
  "🏟️ That's a wide outside off-stump! Ask me about any **player**, **match**, or the **points table** and I'll hit you with real data! 🔥",
  "⚡ Try asking me:\n- 🏏 \"How is Kohli doing?\"\n- 📊 \"Show me the points table\"\n- 🔥 \"What's the live score?\"\n- 🎯 \"Tell me about Bumrah\"\n- 💰 \"Most expensive players\"",
  "🎪 The crowd wants cricket! 😄 Ask about a **specific player**, **today's match**, or compare players — I've got **real IPL data** ready!",
];

// ── Format a player card from real data ──
function formatPlayerCard(player: PlayerData): string {
  let reply = `🌟 **${player.name}** — ${player.teamFull} (${player.team})\n`;
  reply += `🏷️ Role: **${player.role}** | 🌍 ${player.country} | Age: ${player.age} | 💰 ${player.price}\n\n`;

  if (player.batting.runs > 0) {
    reply += `📊 **Batting Stats:**\n`;
    reply += `- Matches: **${player.batting.mat}** | Innings: ${player.batting.inns}\n`;
    reply += `- Runs: **${player.batting.runs}** | Avg: **${player.batting.avg}** | SR: **${player.batting.sr}**\n`;
    reply += `- HS: **${player.batting.hs}** | 4s: ${player.batting.fours} | 6s: ${player.batting.sixes}\n`;
    reply += `- 50s: ${player.batting.fifties} | 100s: ${player.batting.hundreds}\n`;
  }

  if (player.bowling.wkts > 0) {
    reply += `\n🎯 **Bowling Stats:**\n`;
    reply += `- Wickets: **${player.bowling.wkts}** | Avg: **${player.bowling.avg}**\n`;
    reply += `- Economy: **${player.bowling.econ}** | SR: ${player.bowling.sr}\n`;
    if (player.bowling.fourW > 0) reply += `- 4-wicket hauls: ${player.bowling.fourW}\n`;
    if (player.bowling.fiveW > 0) reply += `- 5-wicket hauls: ${player.bowling.fiveW}\n`;
  }

  // Add commentary flair
  if (player.batting.runs > 3000) {
    reply += `\n🔥 An IPL legend with ${player.batting.runs} runs! Absolute class! 👑`;
  } else if (player.batting.sr > 150) {
    reply += `\n💥 Strike rate of ${player.batting.sr}?! This person doesn't bat — they ATTACK! 🔨`;
  } else if (player.bowling.wkts > 100) {
    reply += `\n☠️ ${player.bowling.wkts} wickets in IPL! Batsmen see this bowler and start praying! 🙏`;
  } else {
    reply += `\n🏏 A valuable asset for ${player.team}! Keep an eye on this one! 💪`;
  }

  return reply;
}

// ── Main handler ──
export function generateMockResponse(userMessage: string): string {
  const msg = userMessage.toLowerCase().trim();

  // ── Score / Live Match ──
  if (
    msg.includes("score") || msg.includes("live") ||
    msg.includes("match today") || msg.includes("today's match") ||
    msg.includes("current match") ||
    (msg.includes("today") && (msg.includes("match") || msg.includes("game")))
  ) {
    const live = iplData.currentMatches.find((m) => m.status === "live");
    if (live) {
      const t1 = iplData.teams.find((t) => t.short === live.team1);
      const t2 = iplData.teams.find((t) => t.short === live.team2);
      return `🔴 **LIVE UPDATE!** ${t1?.emoji} ${live.team1} vs ${t2?.emoji} ${live.team2}\n\n**${live.team1}:** ${live.score1}\n**${live.team2}:** ${live.score2}\n\n📍 ${live.venue}\n\n${live.highlight}\n\nThis is shaping up to be an absolute cracker of a match! 🔥\n\n[EXCITEMENT: 9/10]`;
    }
    const upcoming = iplData.currentMatches.find((m) => m.status === "upcoming");
    if (upcoming) {
      const t1 = iplData.teams.find((t) => t.short === upcoming.team1);
      const t2 = iplData.teams.find((t) => t.short === upcoming.team2);
      return `📅 **Next up:** ${t1?.emoji} ${upcoming.team1} vs ${t2?.emoji} ${upcoming.team2}\n\n🕐 ${upcoming.time} | 📍 ${upcoming.venue}\n\n🎯 **Preview:** ${upcoming.prediction}\n\n[EXCITEMENT: 7/10]`;
    }
  }

  // ── Points Table / Standings ──
  if (msg.includes("points") || msg.includes("table") || msg.includes("standing") || msg.includes("ranking")) {
    const top4 = iplData.standings.slice(0, 4);
    const rest = iplData.standings.slice(4);
    let reply = "📊 **IPL 2026 Points Table** 🏆\n\n**🟢 Playoff Zone:**\n";
    top4.forEach((s, i) => {
      const team = iplData.teams.find((t) => t.short === s.team);
      reply += `${i + 1}. ${team?.emoji} **${s.team}** — ${s.points} pts (W:${s.won} L:${s.lost}) NRR: ${s.nrr}\n`;
    });
    reply += "\n**⚪ The Chase:**\n";
    rest.slice(0, 4).forEach((s, i) => {
      const team = iplData.teams.find((t) => t.short === s.team);
      reply += `${i + 5}. ${team?.emoji} ${s.team} — ${s.points} pts (W:${s.won} L:${s.lost})\n`;
    });
    reply += `\n🦁 **CSK** sitting pretty at the top! ⚡\n\n[EXCITEMENT: 7/10]`;
    return reply;
  }

  // ── Who will win / Prediction ──
  if (msg.includes("who will win") || msg.includes("predict") || msg.includes("winner") || msg.includes("win today")) {
    const live = iplData.currentMatches.find((m) => m.status === "live");
    if (live) {
      return `🎯 **Match Prediction: ${live.team1} vs ${live.team2}**\n\n**${live.team1}** — 60% chance 📈\n**${live.team2}** — 40% chance\n\n${live.highlight}\n\nBut this is T20 — one six can change everything! 💥🏏\n\n[EXCITEMENT: 8/10]`;
    }
    return `🏆 **Title Prediction for IPL 2026:**\n\n1. 🦁 **CSK** — Most consistent. Dhoni's aura + Gaikwad's class!\n2. 🌅 **SRH** — Head and Klaasen destroying attacks.\n3. 💜 **KKR** — Narine having a season for the ages!\n\nIn T20, form is temporary, class is permanent, luck is EVERYTHING! 🎲🔥\n\n[EXCITEMENT: 8/10]`;
  }

  // ── Orange Cap / Top scorer ──
  if (msg.includes("orange cap") || msg.includes("top scorer") || msg.includes("most runs") || msg.includes("top bat")) {
    const topBats = getTopBatsmen(5);
    let reply = "🧡 **Orange Cap Race** 🏏\n\n";
    topBats.forEach((p, i) => {
      reply += `${i + 1}. **${p.name}** (${p.team}) — **${p.batting.runs} runs** | Avg: ${p.batting.avg} | SR: ${p.batting.sr}\n`;
    });
    reply += `\n👑 **${topBats[0].name}** leads with ${topBats[0].batting.runs} runs! 🔥\n\n[EXCITEMENT: 8/10]`;
    return reply;
  }

  // ── Purple Cap / Top bowler ──
  if (msg.includes("purple cap") || msg.includes("top bowler") || msg.includes("most wicket") || msg.includes("best bowler")) {
    const topBowls = getTopBowlers(5);
    let reply = "💜 **Purple Cap Race** 🎯\n\n";
    topBowls.forEach((p, i) => {
      reply += `${i + 1}. **${p.name}** (${p.team}) — **${p.bowling.wkts} wkts** | Econ: ${p.bowling.econ} | Avg: ${p.bowling.avg}\n`;
    });
    reply += `\n🎯 **${topBowls[0].name}** leading with ${topBowls[0].bowling.wkts} wickets! 💀\n\n[EXCITEMENT: 8/10]`;
    return reply;
  }

  // ── Most expensive / auction ──
  if (msg.includes("expensive") || msg.includes("auction") || msg.includes("price") || msg.includes("costly")) {
    const expensive = allPlayers
      .filter((p) => p.price)
      .sort((a, b) => {
        const pa = parseFloat(a.price.replace(/[^0-9.]/g, "")) || 0;
        const pb = parseFloat(b.price.replace(/[^0-9.]/g, "")) || 0;
        return pb - pa;
      })
      .slice(0, 5);
    let reply = "💰 **Most Expensive IPL Players** 🏏\n\n";
    expensive.forEach((p, i) => {
      reply += `${i + 1}. **${p.name}** (${p.team}) — **₹${p.price}** | ${p.role}\n`;
    });
    reply += `\n💸 That's some serious money! Worth every penny? You decide! 🤑\n\n[EXCITEMENT: 7/10]`;
    return reply;
  }

  // ── Sixes / records ──
  if (msg.includes("six") || msg.includes("sixes") || msg.includes("most six")) {
    const topSixers = [...allPlayers]
      .filter((p) => p.batting.sixes > 0)
      .sort((a, b) => b.batting.sixes - a.batting.sixes)
      .slice(0, 5);
    let reply = "💥 **Six-Hitting Kings** 🏏\n\n";
    topSixers.forEach((p, i) => {
      reply += `${i + 1}. **${p.name}** (${p.team}) — **${p.batting.sixes} sixes** | SR: ${p.batting.sr}\n`;
    });
    reply += `\n🚀 ${topSixers[0].name} with ${topSixers[0].batting.sixes} sixes — some of those are still in orbit! 🛸\n\n[EXCITEMENT: 8/10]`;
    return reply;
  }

  // ── Specific player queries (use REAL data) ──
  // Try to find any player name in the message
  const playerSearchTerms = msg.split(/\s+/).filter((w) => w.length > 2);
  for (let i = 0; i < playerSearchTerms.length; i++) {
    // Try two-word names first
    if (i < playerSearchTerms.length - 1) {
      const twoWord = `${playerSearchTerms[i]} ${playerSearchTerms[i + 1]}`;
      const player = findPlayerByName(twoWord);
      if (player) {
        return formatPlayerCard(player) + `\n\n[EXCITEMENT: 8/10]`;
      }
    }
    // Try single word
    const player = findPlayerByName(playerSearchTerms[i]);
    if (player) {
      return formatPlayerCard(player) + `\n\n[EXCITEMENT: 8/10]`;
    }
  }

  // Also check common aliases
  const aliases: Record<string, string> = {
    thala: "MS Dhoni", msd: "MS Dhoni", dhoni: "MS Dhoni",
    virat: "Virat Kohli", king: "Virat Kohli",
    rohit: "Rohit Sharma", hitman: "Rohit Sharma",
    bumrah: "Jasprit Bumrah",
    pant: "Rishabh Pant",
    gill: "Shubman Gill",
    hardik: "Hardik Pandya",
    chahal: "Yuzvendra Chahal",
  };
  for (const [alias, fullName] of Object.entries(aliases)) {
    if (msg.includes(alias)) {
      const player = findPlayerByName(fullName);
      if (player) {
        return formatPlayerCard(player) + `\n\n[EXCITEMENT: 8/10]`;
      }
    }
  }

  // ── Team-specific queries ──
  for (const team of iplData.teams) {
    if (msg.includes(team.short.toLowerCase()) || msg.includes(team.name.toLowerCase()) || msg.includes(team.id)) {
      const standing = iplData.standings.find((s) => s.team === team.short);
      const teamPlayers = allPlayers.filter((p) => p.team === team.short);
      const rank = iplData.standings.findIndex((s) => s.team === team.short) + 1;

      let reply = `${team.emoji} **${team.name}** (${team.short})\n\n`;
      reply += `👨‍✈️ Captain: **${team.captain}** | 🏆 Titles: **${team.titles}**\n\n`;

      if (standing) {
        reply += `📊 **Season:** #${rank} ${rank <= 4 ? "✅ Playoff!" : "⚠️ Outside top 4"} | W${standing.won}/L${standing.lost} | ${standing.points} pts | NRR: ${standing.nrr}\n\n`;
      }

      if (teamPlayers.length > 0) {
        const topBat = teamPlayers.filter((p) => p.batting.runs > 0).sort((a, b) => b.batting.runs - a.batting.runs)[0];
        const topBowl = teamPlayers.filter((p) => p.bowling.wkts > 0).sort((a, b) => b.bowling.wkts - a.bowling.wkts)[0];
        reply += `⭐ **Squad:** ${teamPlayers.length} players\n`;
        if (topBat) reply += `- Top Batter: **${topBat.name}** (${topBat.batting.runs} runs)\n`;
        if (topBowl) reply += `- Top Bowler: **${topBowl.name}** (${topBowl.bowling.wkts} wkts)\n`;
      }

      reply += `\n🏏 ${rank <= 4 ? "Looking good for playoffs!" : "Need big wins to climb!"} 🔥\n\n[EXCITEMENT: 7/10]`;
      return reply;
    }
  }

  // ── Hi / Hello / Greetings ──
  if (msg.match(/^(hi|hello|hey|namaste|howdy|yo|sup|greetings)/i) || msg === "hii") {
    return `🏏 **Howzat!** Welcome to ChatIPL!\n\nI have data on **${allPlayers.length} IPL players** ready to go! 🎯\n\nHere's what I can help with:\n- 🔴 **Live scores** — "What's the score?"\n- 📊 **Real stats** — "Tell me about Kohli"\n- 🏆 **Standings** — "Show me the points table"\n- 🔮 **Predictions** — "Who will win?"\n- 💰 **Auction** — "Most expensive players"\n- 💥 **Records** — "Who has the most sixes?"\n\nLet's talk cricket! 🔥\n\n[EXCITEMENT: 6/10]`;
  }

  // ── Fallback ──
  return genericReplies[Math.floor(Math.random() * genericReplies.length)] + "\n\n[EXCITEMENT: 5/10]";
}

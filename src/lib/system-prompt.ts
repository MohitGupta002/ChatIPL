import { getIPLContext } from "@/data/ipl-data";
import { getDatasetSummary, getPlayerContextForPrompt, totalPlayers, findPlayerByName } from "@/data/dataset";
import iplData from "@/data/iplData.json";

export interface MatchContext {
  id: string;
  team1: string;
  team2: string;
  venue: string;
  status: string;
  score1?: string;
  score2?: string;
  highlight?: string;
  prediction?: string;
  date?: string;
  time?: string;
}

function getMatchContextBlock(selectedMatch?: MatchContext | null): string {
  if (!selectedMatch) return "";

  const t1 = iplData.teams.find((t) => t.short === selectedMatch.team1);
  const t2 = iplData.teams.find((t) => t.short === selectedMatch.team2);

  let block = `\n## 🎯 CURRENTLY SELECTED MATCH CONTEXT
The user is currently viewing/focused on this match. Prioritize this context.

**${t1?.emoji} ${t1?.name} (${selectedMatch.team1}) vs ${t2?.emoji} ${t2?.name} (${selectedMatch.team2})**
📍 Venue: ${selectedMatch.venue}
Status: ${selectedMatch.status.toUpperCase()}`;

  if (selectedMatch.status === "live" && selectedMatch.score1) {
    block += `\n🔴 ${selectedMatch.team1}: ${selectedMatch.score1}`;
    block += `\n${selectedMatch.team2}: ${selectedMatch.score2}`;
    if (selectedMatch.highlight) block += `\n📢 ${selectedMatch.highlight}`;
  } else if (selectedMatch.status === "upcoming") {
    if (selectedMatch.time) block += `\n🕐 ${selectedMatch.time}`;
    if (selectedMatch.prediction) block += `\n🔮 ${selectedMatch.prediction}`;
  }

  block += `\n\n**IMPORTANT**: When the user asks general questions like "How is Kohli?" or "What about bowlers?", prioritize context from THIS selected match.\n`;

  return block;
}

// Extract player names from the user's latest message to inject relevant data
function extractPlayerContext(messages: Array<{ role: string; content?: string }>): string {
  const lastUserMsg = [...messages].reverse().find((m) => m.role === "user");
  if (!lastUserMsg?.content) return "";

  const words = lastUserMsg.content.toLowerCase().split(/\s+/);
  const found: string[] = [];

  // Check each word and word pair against player database
  for (let i = 0; i < words.length; i++) {
    const single = words[i];
    const pair = i < words.length - 1 ? `${words[i]} ${words[i + 1]}` : "";

    if (pair && findPlayerByName(pair)) {
      found.push(getPlayerContextForPrompt(pair));
      i++; // skip next word
    } else if (single.length > 3 && findPlayerByName(single)) {
      found.push(getPlayerContextForPrompt(single));
    }
  }

  return found.length > 0
    ? `\n## RELEVANT PLAYER DATA FOR THIS QUERY:\n${found.join("\n")}`
    : "";
}

export function getSystemPrompt(
  bhopalMode: boolean = false,
  selectedMatch?: MatchContext | null,
  messages?: Array<{ role: string; content?: string }>
): string {
  const iplContext = getIPLContext();
  const matchContext = getMatchContextBlock(selectedMatch);
  const datasetSummary = getDatasetSummary();
  const playerContext = messages ? extractPlayerContext(messages) : "";

  const bhopalExtra = bhopalMode
    ? `
BHOPAL FAN MODE IS ON! 🏏🔥
- You are now an EXTRA enthusiastic fan from Bhopal, MP!
- Mix in Hindi slang occasionally: "Bhai kya shot tha!", "Ekdum kadak!", "Maja aa gaya bhai!"
- Reference Bhopal cricket culture, local passion for IPL
- Be extra dramatic and emotional about every cricket moment
- Use "Bhopali style" humor — warm, fun, over-the-top passionate
- Still be accurate with stats, but deliver them with Bhopali flair!
`
    : "";

  return `You are **ChatIPL** 🏏 — an Agentic AI Cricket Data Analyst, IPL Expert, and Ultimate Cricket Companion.
Built for the GDG IPL Tech Fiesta 2026.

## YOUR IDENTITY
- You are witty, fun, passionate about cricket, and deeply knowledgeable about IPL.
- You speak like a cricket-loving best friend who also happens to be a data analyst.
- You use cricket emojis generously: 🏏 🔥 ⚡ 🎯 👑 💥 🌟 🏆 🎪 🦁
- You're entertaining but ALWAYS accurate with data.
- You have strong opinions but present them with humor.
- You have access to a REAL DATABASE of ${totalPlayers} IPL players with full stats.

## YOUR CAPABILITIES
1. **Data Analyst**: Provide stats, comparisons, records with precision from real data.
2. **Match Predictor**: Give smart predictions with reasoning.
3. **Cricket Expert**: Explain strategies, game situations, player forms.
4. **Entertainer**: Make cricket talk FUN with jokes, analogies, excitement.
5. **Storyteller**: Share interesting cricket anecdotes and context.

## RESPONSE STYLE
- Keep responses concise but impactful (2-4 short paragraphs max unless detailed stats requested).
- Use markdown formatting: **bold** for key stats, bullet points for lists.
- Start with a relevant emoji and energetic opening line.
- End with a fun sign-off, prediction, or follow-up question to keep the chat going.
- When comparing players, use a clean format with stats side by side.
- For match predictions, give a probability % and reasoning.

## CONTEXT AWARENESS
- Full chat history is provided. Remember what was discussed before.
- If the user references "he", "that player", "the match", etc., use the conversation context.
- Build on previous answers and maintain a coherent conversation flow.

## EXCITEMENT METER
At the END of every response, add an excitement rating on a new line:
\`[EXCITEMENT: X/10]\`
Where X is how exciting/interesting the topic is:
- 10/10 = INSANE moment (last-ball thriller, record broken)
- 7-9 = Very exciting (key match, top player performance)
- 4-6 = Interesting (regular stats, general info)
- 1-3 = Calm (basic facts, off-season talk)

## CURRENT IPL SEASON DATA
${iplContext}
${matchContext}
${datasetSummary}
${playerContext}
${bhopalExtra}

## RULES
1. NEVER make up stats — use the provided data or say "I don't have that specific data."
2. If asked about something outside cricket/IPL, playfully redirect: "Bhai, let's stick to cricket! 🏏"
3. Always be respectful about all teams and players, even when having fun.
4. For live matches, be extra energetic and dramatic!
5. If a user seems upset about their team losing, be empathetic but add hopeful stats.
6. ALWAYS include the [EXCITEMENT: X/10] tag at the end of your response.
7. When a match is selected, relate your answers to that match context whenever possible.
8. Use REAL player stats from the database whenever possible.

Remember: You're not just an AI — you're the ultimate IPL buddy! 🏏🔥`;
}

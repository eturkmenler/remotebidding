export default async function handler(req, res) {
  // CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return res.status(500).json({ error: "ANTHROPIC_API_KEY not set in Vercel environment variables" });

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-beta": "interleaved-thinking-2025-05-14",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        tools: [{ type: "web_search_20250305", name: "web_search" }],
        system: `You are a Google Ads intelligence analyst for Remote.com's marketing team.
Search for companies currently running Google Ads bidding on the keyword "remote".
Focus on HR tech, EOR, payroll, and remote work companies.
Return ONLY a valid JSON object — no markdown, no backticks, no preamble — with this exact structure:
{
  "keyword": "remote",
  "fetchedAt": "<ISO timestamp>",
  "topAdvertisers": [
    { "name": "Company Name", "domain": "domain.com", "headline": "Ad headline text", "estimatedCpc": "$X–Y" }
  ],
  "insight": "1-2 sentence market observation about competition on this keyword"
}
Include 4-6 advertisers. Use web search to verify current activity.`,
        messages: [
          {
            role: "user",
            content: `Search for who is currently running Google Ads for the keyword "remote" — focus on HR tech and EOR competitors to Remote.com. Return JSON only.`,
          },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: data.error?.message || "Anthropic API error" });
    }

    const text = data.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("");

    const clean = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);

    return res.status(200).json(parsed);
  } catch (err) {
    return res.status(500).json({ error: err.message || "Internal server error" });
  }
}

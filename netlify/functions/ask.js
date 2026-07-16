exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 200,
      body: process.env.ANTHROPIC_API_KEY
        ? "READY: key found (" + process.env.ANTHROPIC_API_KEY.slice(0, 10) + "...)"
        : "NOT READY: ANTHROPIC_API_KEY missing in this deploy"
    };
  }

  let prompt = "", recent = false;
  try { ({ prompt, recent } = JSON.parse(event.body || "{}")); } catch (e) {}
  if (!prompt) return { statusCode: 400, body: JSON.stringify({ error: "no prompt" }) };

  const payload = {
    model: "claude-sonnet-4-6",
    max_tokens: 2500,
    messages: [{ role: "user", content: prompt }]
  };
  if (recent) payload.tools = [{ type: "web_search_20250305", name: "web_search" }];

  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01"
    },
    body: JSON.stringify(payload)
  });

  const data = await r.json();
  if (!r.ok) return { statusCode: r.status, body: JSON.stringify(data) };

  const text = (data.content || [])
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("\n");

  return {
    statusCode: 200,
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ text })
  };
};

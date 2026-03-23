const MCP_SERVER_URL =
  process.env.MCP_SERVER_URL || "http://localhost:3001/mcp";

export async function POST(req: Request) {
  const { name, arguments: args } = await req.json();
  if (!name) return Response.json({ error: "Missing tool name" }, { status: 400 });

  try {
    const res = await fetch(MCP_SERVER_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: Date.now(),
        method: "tools/call",
        params: { name, arguments: args || {} },
      }),
      signal: AbortSignal.timeout(10000),
    });

    const text = await res.text();
    const dataLine = text.split("\n").find((l) => l.startsWith("data:"));
    if (!dataLine) return Response.json({ error: "No data in MCP response" }, { status: 502 });

    const parsed = JSON.parse(dataLine.slice(5));
    if (parsed.error) return Response.json(parsed.error, { status: 502 });

    const contents = parsed.result?.content || [];
    const textContent = contents
      .filter((c: any) => c.type === "text")
      .map((c: any) => c.text)
      .join("\n");

    return new Response(textContent || JSON.stringify(parsed.result), {
      headers: { "Content-Type": "text/plain" },
    });
  } catch (err) {
    return Response.json({ error: String(err) }, { status: 502 });
  }
}

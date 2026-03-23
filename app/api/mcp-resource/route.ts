const MCP_SERVER_URL =
  process.env.MCP_SERVER_URL || "http://localhost:3001/mcp";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const uri = url.searchParams.get("uri");
  if (!uri) return new Response("Missing uri parameter", { status: 400 });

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
        method: "resources/read",
        params: { uri },
      }),
      signal: AbortSignal.timeout(10000),
    });

    const text = await res.text();
    const dataLine = text.split("\n").find((l) => l.startsWith("data:"));
    if (!dataLine) return new Response("No data in MCP response", { status: 502 });

    const parsed = JSON.parse(dataLine.slice(5));
    if (parsed.error)
      return new Response(JSON.stringify(parsed.error), { status: 502 });

    const html = parsed.result?.contents?.[0]?.text;
    if (!html) return new Response("No HTML content found", { status: 404 });

    return new Response(html, {
      headers: {
        "Content-Type": "text/html",
        "Cache-Control": "public, max-age=60",
      },
    });
  } catch (err) {
    return new Response(String(err), { status: 502 });
  }
}

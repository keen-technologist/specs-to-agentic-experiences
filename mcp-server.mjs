/**
 * Standalone MCP server for banking tools.
 * Run with: node mcp-server.mjs
 * Listens on port 3001 (or MCP_PORT env var).
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { createServer } from "node:http";
import { z } from "zod";

// --- Mock data (duplicated to keep this standalone) ---

const transactions = [
  { id: "TXN-001", date: "2026-03-17", amount: 45200, merchant: "Offshore Holdings Ltd", category: "Wire Transfer", riskScore: 92, flagged: true, status: "under_review", country: "Cayman Islands", reviewedBy: null },
  { id: "TXN-002", date: "2026-03-18", amount: 12750, merchant: "CryptoExchange Pro", category: "Cryptocurrency", riskScore: 88, flagged: true, status: "pending", country: "Singapore", reviewedBy: null },
  { id: "TXN-003", date: "2026-03-16", amount: 78500, merchant: "Unknown Shell Corp", category: "Wire Transfer", riskScore: 95, flagged: false, status: "pending", country: "Panama", reviewedBy: null },
  { id: "TXN-004", date: "2026-03-18", amount: 320.5, merchant: "Starbucks", category: "Food & Beverage", riskScore: 5, flagged: false, status: "approved", country: "United States", reviewedBy: "auto" },
  { id: "TXN-005", date: "2026-03-17", amount: 1500, merchant: "Amazon Web Services", category: "Technology", riskScore: 12, flagged: false, status: "approved", country: "United States", reviewedBy: "auto" },
  { id: "TXN-006", date: "2026-03-15", amount: 28900, merchant: "Rapid Money Transfer", category: "Wire Transfer", riskScore: 78, flagged: false, status: "under_review", country: "Nigeria", reviewedBy: null },
  { id: "TXN-007", date: "2026-03-18", amount: 5200, merchant: "Luxury Watches Inc", category: "Retail", riskScore: 45, flagged: false, status: "approved", country: "Switzerland", reviewedBy: "J. Smith" },
  { id: "TXN-008", date: "2026-03-14", amount: 890, merchant: "Netflix", category: "Entertainment", riskScore: 3, flagged: false, status: "approved", country: "United States", reviewedBy: "auto" },
  { id: "TXN-009", date: "2026-03-17", amount: 34100, merchant: "Gemstone Traders Intl", category: "Commodities", riskScore: 82, flagged: false, status: "pending", country: "South Africa", reviewedBy: null },
  { id: "TXN-010", date: "2026-03-18", amount: 175, merchant: "Uber", category: "Transportation", riskScore: 2, flagged: false, status: "approved", country: "United States", reviewedBy: "auto" },
  { id: "TXN-011", date: "2026-03-16", amount: 62000, merchant: "Phantom Consulting LLC", category: "Professional Services", riskScore: 89, flagged: true, status: "under_review", country: "British Virgin Islands", reviewedBy: null },
  { id: "TXN-012", date: "2026-03-13", amount: 4300, merchant: "Delta Airlines", category: "Travel", riskScore: 15, flagged: false, status: "approved", country: "United States", reviewedBy: "auto" },
];

function getFraudResult(transactionId) {
  const txn = transactions.find((t) => t.id === transactionId);
  return {
    score: txn?.riskScore ?? 50,
    reasons: [
      "Unusual transaction amount for account profile",
      "Recipient in high-risk jurisdiction",
      "No prior relationship with merchant",
    ],
  };
}

function getKYCResult(merchantName) {
  return {
    status: "pending",
    riskLevel: "high",
    details: `KYC verification pending for ${merchantName}. Enhanced due diligence required.`,
  };
}

// --- MCP Server setup ---

function createMcpServer() {
  const server = new McpServer({
    name: "banking-mcp-server",
    version: "1.0.0",
  });

  server.registerTool(
    "analyze_fraud",
    {
      title: "Fraud Analysis",
      description: "Analyze a banking transaction for fraud risk. Returns risk score and reasons.",
      inputSchema: {
        transactionId: z.string().describe("Transaction ID, e.g. TXN-001"),
      },
      _meta: { "ui/resourceUri": "resource://banking/fraud-viewer" },
    },
    async ({ transactionId }) => {
      const result = getFraudResult(transactionId);
      const txn = transactions.find((t) => t.id === transactionId);
      return {
        content: [{
          type: "text",
          text: JSON.stringify({
            transactionId,
            merchant: txn?.merchant ?? "Unknown",
            amount: txn?.amount ?? 0,
            country: txn?.country ?? "Unknown",
            ...result,
          }, null, 2),
        }],
      };
    }
  );

  server.registerTool(
    "verify_kyc",
    {
      title: "KYC Verification",
      description: "Run KYC verification for a merchant. Returns verification status and risk level.",
      inputSchema: {
        merchantName: z.string().describe("Name of the merchant to verify"),
      },
      _meta: { "ui/resourceUri": "resource://banking/kyc-viewer" },
    },
    async ({ merchantName }) => {
      const result = getKYCResult(merchantName);
      return {
        content: [{
          type: "text",
          text: JSON.stringify({ merchantName, ...result }, null, 2),
        }],
      };
    }
  );

  server.registerTool(
    "query_transactions",
    {
      title: "Transaction Query",
      description: "Query banking transactions. Filter by status, risk level, or country.",
      inputSchema: {
        filter: z.enum(["all", "high-risk", "flagged", "pending"]).optional()
          .describe("Filter: all, high-risk (score>75), flagged, or pending"),
        country: z.string().optional().describe("Filter by country name"),
      },
      _meta: { "ui/resourceUri": "resource://banking/transaction-viewer" },
    },
    async ({ filter, country }) => {
      let results = [...transactions];
      if (filter === "high-risk") results = results.filter((t) => t.riskScore > 75);
      else if (filter === "flagged") results = results.filter((t) => t.flagged);
      else if (filter === "pending") results = results.filter((t) => t.status === "pending");
      if (country) results = results.filter((t) => t.country.toLowerCase().includes(country.toLowerCase()));
      return {
        content: [{
          type: "text",
          text: JSON.stringify({ count: results.length, transactions: results }, null, 2),
        }],
      };
    }
  );

  // --- MCP App Resources (HTML UIs) ---

  const VIEWER_STYLES = `
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Inter', system-ui, sans-serif; background: #f9f9fd; color: #1a1c1f; padding: 20px; }
    .card { background: #fff; border-radius: 16px; padding: 24px; }
    .label { font-size: 10px; text-transform: uppercase; letter-spacing: 0.08em; color: #434656; font-weight: 600; }
    .value { font-size: 28px; font-weight: 700; letter-spacing: -0.02em; }
    .row { display: flex; gap: 16px; margin-top: 16px; }
    .metric { flex: 1; background: #f3f3f7; border-radius: 12px; padding: 16px; }
    .tag { display: inline-block; font-size: 11px; font-weight: 600; padding: 4px 10px; border-radius: 100px; }
    .tag-red { background: #fef2f2; color: #952200; }
    .tag-green { background: #f0fdf4; color: #16a34a; }
    .tag-yellow { background: #fefce8; color: #a16207; }
    .tag-blue { background: #dde1ff; color: #003ec7; }
    .list { margin-top: 12px; }
    .list-item { padding: 8px 0; border-bottom: 1px solid #f3f3f7; font-size: 13px; color: #434656; }
    .list-item:last-child { border-bottom: none; }
    h2 { font-size: 18px; font-weight: 700; margin-bottom: 4px; }
    .subtitle { font-size: 13px; color: #434656; margin-bottom: 16px; }
    table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 13px; }
    th { text-align: left; padding: 8px 12px; font-size: 10px; text-transform: uppercase; letter-spacing: 0.06em; color: #434656; background: #f3f3f7; }
    td { padding: 8px 12px; border-bottom: 1px solid #f3f3f7; }
    .score-bar { height: 6px; border-radius: 3px; background: #f3f3f7; margin-top: 4px; }
    .score-fill { height: 100%; border-radius: 3px; }
    .action-btn { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 600; padding: 8px 16px; border-radius: 100px; border: none; cursor: pointer; transition: opacity 0.15s; }
    .action-btn:hover { opacity: 0.85; }
    .action-btn-primary { background: #003ec7; color: #fff; }
    .action-btn-secondary { background: #dde1ff; color: #003ec7; }
    .actions-row { display: flex; gap: 8px; margin-top: 20px; flex-wrap: wrap; }
  `;

  server.registerResource("fraud-viewer", "resource://banking/fraud-viewer",
    { description: "Interactive fraud analysis viewer", mimeType: "text/html" },
    async () => ({
      contents: [{
        uri: "resource://banking/fraud-viewer", mimeType: "text/html",
        text: `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>${VIEWER_STYLES}</style></head><body>
<div class="card" id="app"><h2>Fraud Analysis</h2><p class="subtitle" id="subtitle">Loading...</p><div class="row" id="metrics"></div><div class="list" id="reasons"></div><div class="actions-row" id="actions"></div></div>
<script>
let _data={};
function sendAction(msg){window.parent.postMessage({type:'copilot-action',message:msg},'*');}
function renderFraud(r,input){
  _data=r;
  document.getElementById('subtitle').textContent=(r.transactionId||input.transactionId||'N/A')+' — '+(r.merchant||'Unknown');
  const c=r.score>75?'#952200':r.score>40?'#a16207':'#16a34a';
  document.getElementById('metrics').innerHTML='<div class="metric"><div class="label">Risk Score</div><div class="value" style="color:'+c+'">'+r.score+'</div><div class="score-bar"><div class="score-fill" style="width:'+r.score+'%;background:'+c+'"></div></div></div><div class="metric"><div class="label">Amount</div><div class="value">$'+(r.amount||0).toLocaleString()+'</div></div><div class="metric"><div class="label">Country</div><div class="value" style="font-size:16px">'+(r.country||'N/A')+'</div></div>';
  document.getElementById('reasons').innerHTML='<div class="label" style="margin-top:16px;margin-bottom:8px">Risk Factors</div>'+(r.reasons||[]).map(function(x){return'<div class="list-item">'+x+'</div>'}).join('');
  var m=r.merchant||'Unknown';
  document.getElementById('actions').innerHTML='<button class="action-btn action-btn-primary" onclick="sendAction(\\'Run KYC verification on '+m.replace(/'/g,"")+'\\')">Verify Merchant (KYC)</button>'+(r.score>75?'<button class="action-btn action-btn-secondary" onclick="sendAction(\\'Show all high-risk transactions\\')">View All High-Risk</button>':'');
}
let _input={};
window.addEventListener('message',(e)=>{
  const d=e.data;if(!d)return;
  if(d.jsonrpc==='2.0'){
    if(d.method==='ui/notifications/tool-input'){_input=d.params?.arguments||{};return;}
    if(d.method==='ui/notifications/tool-result'){
      const raw=d.params?.content?.[0]?.text;
      if(raw)try{renderFraud(JSON.parse(raw),_input)}catch(err){}
      return;
    }
    return;
  }
  const raw=d.result?.content?.[0]?.text;
  if(raw)try{renderFraud(JSON.parse(raw),d.toolInput||{})}catch(err){}
});
</script></body></html>`,
      }],
    })
  );

  server.registerResource("kyc-viewer", "resource://banking/kyc-viewer",
    { description: "KYC verification viewer", mimeType: "text/html" },
    async () => ({
      contents: [{
        uri: "resource://banking/kyc-viewer", mimeType: "text/html",
        text: `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>${VIEWER_STYLES}</style></head><body>
<div class="card" id="app"><h2>KYC Verification</h2><p class="subtitle" id="subtitle">Loading...</p><div class="row" id="metrics"></div><div id="details" style="margin-top:16px"></div><div class="actions-row" id="actions"></div></div>
<script>
function sendAction(msg){window.parent.postMessage({type:'copilot-action',message:msg},'*');}
function renderKYC(r){
  document.getElementById('subtitle').textContent=r.merchantName||'Unknown';
  const st=r.status==='verified'?'tag-green':r.status==='failed'?'tag-red':'tag-yellow';
  const rt=r.riskLevel==='high'?'tag-red':r.riskLevel==='medium'?'tag-yellow':'tag-green';
  document.getElementById('metrics').innerHTML='<div class="metric"><div class="label">Status</div><div style="margin-top:8px"><span class="tag '+st+'">'+(r.status||'unknown').toUpperCase()+'</span></div></div><div class="metric"><div class="label">Risk Level</div><div style="margin-top:8px"><span class="tag '+rt+'">'+(r.riskLevel||'unknown').toUpperCase()+'</span></div></div>';
  document.getElementById('details').innerHTML='<div class="label">Details</div><p style="margin-top:8px;font-size:13px;color:#434656">'+(r.details||'')+'</p>';
  var m=r.merchantName||'Unknown';
  document.getElementById('actions').innerHTML='<button class="action-btn action-btn-primary" onclick="sendAction(\\'Show all transactions for '+m.replace(/'/g,"")+'\\')">View Transactions</button><button class="action-btn action-btn-secondary" onclick="sendAction(\\'Analyze the highest-risk transaction for fraud\\')">Analyze Top Risk</button>';
}
window.addEventListener('message',(e)=>{
  const d=e.data;if(!d)return;
  if(d.jsonrpc==='2.0'){
    if(d.method==='ui/notifications/tool-result'){
      const raw=d.params?.content?.[0]?.text;
      if(raw)try{renderKYC(JSON.parse(raw))}catch(err){}
      return;
    }
    return;
  }
  const raw=d.result?.content?.[0]?.text;
  if(raw)try{renderKYC(JSON.parse(raw))}catch(err){}
});
</script></body></html>`,
      }],
    })
  );

  server.registerResource("transaction-viewer", "resource://banking/transaction-viewer",
    { description: "Transaction dashboard viewer", mimeType: "text/html" },
    async () => ({
      contents: [{
        uri: "resource://banking/transaction-viewer", mimeType: "text/html",
        text: `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>${VIEWER_STYLES}
    tr.clickable { cursor: pointer; transition: background 0.15s; }
    tr.clickable:hover { background: #f3f3f7; }
    .click-hint { font-size: 11px; color: #434656; margin-top: 12px; font-style: italic; }
</style></head><body>
<div class="card" id="app"><h2>Transaction Results</h2><p class="subtitle" id="subtitle">Loading...</p><table><thead><tr><th>ID</th><th>Merchant</th><th>Amount</th><th>Risk</th><th>Status</th><th>Country</th></tr></thead><tbody id="tbody"></tbody></table><p class="click-hint" id="hint"></p></div>
<script>
function sendAction(msg){window.parent.postMessage({type:'copilot-action',message:msg},'*');}
function renderTxns(r){
  const txns=r.transactions||[];
  document.getElementById('subtitle').textContent=r.count+' transaction'+(r.count!==1?'s':'')+' found';
  document.getElementById('tbody').innerHTML=txns.map(function(t){
    const c=t.riskScore>75?'#952200':t.riskScore>40?'#a16207':'#16a34a';
    const s=t.status==='approved'?'tag-green':t.status==='declined'?'tag-red':t.status==='under_review'?'tag-yellow':'tag-blue';
    return'<tr class="clickable" onclick="sendAction(\\'Analyze '+t.id+' for fraud\\')"><td style="font-weight:600">'+t.id+'</td><td>'+t.merchant+'</td><td>$'+t.amount.toLocaleString()+'</td><td style="color:'+c+';font-weight:600">'+t.riskScore+'</td><td><span class="tag '+s+'">'+t.status.replace('_',' ')+'</span></td><td>'+t.country+'</td></tr>';
  }).join('');
  if(txns.length>0) document.getElementById('hint').textContent='Click any row to analyze that transaction for fraud';
}
window.addEventListener('message',(e)=>{
  const d=e.data;if(!d)return;
  if(d.jsonrpc==='2.0'){
    if(d.method==='ui/notifications/tool-result'){
      const raw=d.params?.content?.[0]?.text;
      if(raw)try{renderTxns(JSON.parse(raw))}catch(err){}
      return;
    }
    return;
  }
  const raw=d.result?.content?.[0]?.text;
  if(raw)try{renderTxns(JSON.parse(raw))}catch(err){}
});
</script></body></html>`,
      }],
    })
  );

  return server;
}

// --- HTTP Server ---

const PORT = parseInt(process.env.MCP_PORT || "3001", 10);

const httpServer = createServer(async (req, res) => {
  // CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, mcp-session-id, Last-Event-ID, mcp-protocol-version");
  res.setHeader("Access-Control-Expose-Headers", "mcp-session-id, mcp-protocol-version");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  // Only handle /mcp path
  const url = new URL(req.url, `http://localhost:${PORT}`);
  if (url.pathname !== "/mcp") {
    res.writeHead(404);
    res.end("Not found");
    return;
  }

  try {
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined, // stateless
    });
    const server = createMcpServer();
    await server.connect(transport);
    await transport.handleRequest(req, res);
    // Server will be garbage collected after response completes
  } catch (err) {
    console.error("MCP server error:", err);
    if (!res.headersSent) {
      res.writeHead(500);
      res.end("Internal server error");
    }
  }
});

httpServer.listen(PORT, () => {
  console.log(`Banking MCP server running at http://localhost:${PORT}/mcp`);
});

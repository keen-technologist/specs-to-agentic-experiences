export interface Transaction {
  id: string;
  date: string;
  amount: number;
  merchant: string;
  category: string;
  riskScore: number;
  flagged: boolean;
  status: "pending" | "approved" | "declined" | "under_review";
  country: string;
  reviewedBy: string | null;
}

export const transactions: Transaction[] = [
  {
    id: "TXN-001",
    date: "2026-03-17",
    amount: 45200.0,
    merchant: "Offshore Holdings Ltd",
    category: "Wire Transfer",
    riskScore: 92,
    flagged: true,
    status: "under_review",
    country: "Cayman Islands",
    reviewedBy: null,
  },
  {
    id: "TXN-002",
    date: "2026-03-18",
    amount: 12750.0,
    merchant: "CryptoExchange Pro",
    category: "Cryptocurrency",
    riskScore: 88,
    flagged: true,
    status: "pending",
    country: "Singapore",
    reviewedBy: null,
  },
  {
    id: "TXN-003",
    date: "2026-03-16",
    amount: 78500.0,
    merchant: "Unknown Shell Corp",
    category: "Wire Transfer",
    riskScore: 95,
    flagged: false,
    status: "pending",
    country: "Panama",
    reviewedBy: null,
  },
  {
    id: "TXN-004",
    date: "2026-03-18",
    amount: 320.5,
    merchant: "Starbucks",
    category: "Food & Beverage",
    riskScore: 5,
    flagged: false,
    status: "approved",
    country: "United States",
    reviewedBy: "auto",
  },
  {
    id: "TXN-005",
    date: "2026-03-17",
    amount: 1500.0,
    merchant: "Amazon Web Services",
    category: "Technology",
    riskScore: 12,
    flagged: false,
    status: "approved",
    country: "United States",
    reviewedBy: "auto",
  },
  {
    id: "TXN-006",
    date: "2026-03-15",
    amount: 28900.0,
    merchant: "Rapid Money Transfer",
    category: "Wire Transfer",
    riskScore: 78,
    flagged: false,
    status: "under_review",
    country: "Nigeria",
    reviewedBy: null,
  },
  {
    id: "TXN-007",
    date: "2026-03-18",
    amount: 5200.0,
    merchant: "Luxury Watches Inc",
    category: "Retail",
    riskScore: 45,
    flagged: false,
    status: "approved",
    country: "Switzerland",
    reviewedBy: "J. Smith",
  },
  {
    id: "TXN-008",
    date: "2026-03-14",
    amount: 890.0,
    merchant: "Netflix",
    category: "Entertainment",
    riskScore: 3,
    flagged: false,
    status: "approved",
    country: "United States",
    reviewedBy: "auto",
  },
  {
    id: "TXN-009",
    date: "2026-03-17",
    amount: 34100.0,
    merchant: "Gemstone Traders Intl",
    category: "Commodities",
    riskScore: 82,
    flagged: false,
    status: "pending",
    country: "South Africa",
    reviewedBy: null,
  },
  {
    id: "TXN-010",
    date: "2026-03-18",
    amount: 175.0,
    merchant: "Uber",
    category: "Transportation",
    riskScore: 2,
    flagged: false,
    status: "approved",
    country: "United States",
    reviewedBy: "auto",
  },
  {
    id: "TXN-011",
    date: "2026-03-16",
    amount: 62000.0,
    merchant: "Phantom Consulting LLC",
    category: "Professional Services",
    riskScore: 89,
    flagged: true,
    status: "under_review",
    country: "British Virgin Islands",
    reviewedBy: null,
  },
  {
    id: "TXN-012",
    date: "2026-03-13",
    amount: 4300.0,
    merchant: "Delta Airlines",
    category: "Travel",
    riskScore: 15,
    flagged: false,
    status: "approved",
    country: "United States",
    reviewedBy: "auto",
  },
];

export interface FraudResult {
  score: number;
  reasons: string[];
  iframeUrl: string;
}

export interface KYCResult {
  status: "verified" | "pending" | "failed";
  riskLevel: "low" | "medium" | "high";
  details: string;
  iframeUrl: string;
}

export function getFraudResult(transactionId: string): FraudResult {
  const txn = transactions.find((t) => t.id === transactionId);
  return {
    score: txn?.riskScore ?? 50,
    reasons: [
      "Unusual transaction amount for account profile",
      "Recipient in high-risk jurisdiction",
      "No prior relationship with merchant",
    ],
    iframeUrl: "/mcp-apps/fraud-viewer.html",
  };
}

export function getKYCResult(merchantName: string): KYCResult {
  return {
    status: "pending",
    riskLevel: "high",
    details: `KYC verification pending for ${merchantName}. Enhanced due diligence required.`,
    iframeUrl: "/mcp-apps/kyc-viewer.html",
  };
}

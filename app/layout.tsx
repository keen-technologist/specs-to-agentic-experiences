import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "@copilotkit/react-ui/styles.css";
import { CopilotKitProvider } from "./copilotkit-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Adaptive Banking Platform",
  description: "Agentic UX Demo — Agent is the App, Platform, and Copilot",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <div className="bg-slate-900 text-slate-300 text-xs px-6 py-2 flex items-center justify-between">
          <span>
            <span className="font-semibold text-slate-100">Scenario:</span>{" "}
            CFO reviewing $136K in flagged transactions before Thursday board meeting — week of March 17, 2026
          </span>
          <span className="text-slate-500">Adaptive Banking Platform</span>
        </div>
        <CopilotKitProvider>{children}</CopilotKitProvider>
      </body>
    </html>
  );
}

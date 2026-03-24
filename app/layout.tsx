import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "@copilotkit/react-ui/styles.css";
import "./copilotkit-theme.css";
import { CopilotKitProvider } from "./copilotkit-provider";
import Link from "next/link";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["100", "300", "400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Specs to Agentic Experiences",
  description:
    "A three-act synthesis of structural precision and autonomous interface generation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} h-full antialiased scroll-smooth`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-surface text-on-surface font-[Inter,sans-serif]">
        {/* Glassmorphism Nav */}
        <nav className="sticky top-0 z-50 bg-surface/80 backdrop-blur-xl flex justify-between items-center w-full px-8 py-4">
          <Link href="/" className="text-lg font-bold tracking-tighter text-on-surface">
            Specs to Agentic Experiences
          </Link>
          <div className="hidden md:flex gap-10 items-center">
            <Link
              href="/foundation"
              className="text-on-surface-variant hover:text-primary transition-colors text-sm"
            >
              Foundation
            </Link>
            <Link
              href="/static-ux"
              className="text-on-surface-variant hover:text-primary transition-colors text-sm"
            >
              UX Spectrum
            </Link>
            <Link
              href="/mcp-apps"
              className="text-on-surface-variant hover:text-primary transition-colors text-sm"
            >
              Interop
            </Link>
            <Link
              href="/playground"
              className="text-on-surface-variant hover:text-primary transition-colors text-sm"
            >
              Playground
            </Link>
          </div>
        </nav>

        <CopilotKitProvider>{children}</CopilotKitProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Agentrade | Your Trading Strategy. Automated.",
  description:
    "We build custom trading bots that execute your strategy 24/7 — across any exchange, any market. Crypto, forex, futures automation.",
  keywords: [
    "trading bot",
    "algorithmic trading",
    "crypto bot",
    "trading automation",
    "Binance bot",
    "Bybit bot",
    "trading strategy",
  ],
  openGraph: {
    title: "Agentrade | Your Trading Strategy. Automated.",
    description:
      "Custom trading bots for crypto, forex, and futures. Built by experts, deployed 24/7.",
    url: "https://agentrade.dev",
    siteName: "Agentrade",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}

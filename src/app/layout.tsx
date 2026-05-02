import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChatIPL — AI Cricket Analyst | IPL 2026",
  description:
    "Your AI-powered IPL cricket companion. Ask about matches, players, stats, predictions & more. Powered by Gemini AI.",
  keywords: [
    "IPL",
    "cricket",
    "AI",
    "chat",
    "IPL 2026",
    "cricket stats",
    "match predictions",
  ],
  authors: [{ name: "ChatIPL" }],
  openGraph: {
    title: "ChatIPL — AI Cricket Analyst",
    description: "Your ultimate AI-powered IPL companion for stats, predictions & cricket banter!",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bhavish-portfolio.vercel.app"),
  title: "Bhavish R — Computer Science Engineer | AI/ML | Full-Stack | Mobile",
  description:
    "Bhavish R — Computer Science Engineer building intelligent digital experiences with AI, full-stack, and mobile technologies. Flutter, C++, React, Firebase, RAG, LangChain. 9.80 CGPA, 300+ LeetCode problems, National hackathon podiums.",
  keywords: [
    "Bhavish R",
    "Computer Science Engineer",
    "Flutter Developer",
    "AI Engineer",
    "Full Stack Developer",
    "RAG",
    "LangChain",
    "C++",
    "React",
    "Firebase",
    "BMSIT",
    "Portfolio",
  ],
  authors: [{ name: "Bhavish R", url: "https://github.com/Bhavish-gowda/" }],
  creator: "Bhavish R",
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Bhavish R — Computer Science Engineer",
    description:
      "Building intelligent digital experiences with AI, full-stack, and mobile development. Flutter, C++, React, Firebase, RAG, LangChain.",
    siteName: "Bhavish R Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhavish R — Computer Science Engineer",
    description:
      "Building intelligent digital experiences with AI, full-stack, and mobile development.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="alternate icon" href="/favicon.svg" />
        <meta name="theme-color" content="#030712" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="min-h-full flex flex-col overflow-x-hidden">{children}</body>
    </html>
  );
}

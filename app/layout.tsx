import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import CursorFollower from "@/components/CursorFollower";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import Spotlight from "@/components/Spotlight";
import Particles from "@/components/Particles";
import Background from "@/components/three/Background";
import { profile } from "@/lib/data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Premium display typeface for headings.
const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const description =
  "Pankaj Kumar — Machine Learning engineer & data scientist, CSE student at NIT Durgapur. I build ML models, grounded LLM agents and data pipelines, and ship them as full-stack products.";

export const metadata: Metadata = {
  metadataBase: new URL("https://pankaj.dev"),
  title: {
    default: `${profile.name} — ML Engineer & Data Scientist`,
    template: `%s · ${profile.name}`,
  },
  description,
  keywords: [
    "Pankaj Kumar",
    "Machine Learning Engineer",
    "Data Scientist",
    "LLM Agents",
    "Full-Stack Developer",
    "NIT Durgapur",
    "Next.js",
    "React",
    "Portfolio",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    title: `${profile.name} — ML Engineer & Data Scientist`,
    description,
    siteName: `${profile.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ML Engineer & Data Scientist`,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="relative min-h-full overflow-x-hidden bg-[#050505] text-foreground">
        {/* Aurora animated background */}
        <div className="aurora pointer-events-none fixed inset-0 -z-20" />
        {/* Ambient blue/purple glow + grid texture */}
        <div className="ambient pointer-events-none fixed inset-0 -z-10" />
        <div className="grid-fade pointer-events-none fixed inset-0 -z-10" />
        {/* Floating particle layer */}
        <Particles />
        {/* Spotlight glow trailing the cursor */}
        <Spotlight />
        {/* Lazy WebGL starfield + floating gem */}
        <Background />
        {/* Custom cursor (pointer:fine only) */}
        <CursorFollower />
        {/* Scroll progress bar */}
        <ScrollProgress />
        {/* Lenis smooth scrolling */}
        <SmoothScroll />
        <div className="relative z-10 flex min-h-full flex-col">{children}</div>
      </body>
    </html>
  );
}

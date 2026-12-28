import type { Metadata } from "next";
import { Sora, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import BackgroundFX from "@/components/BackgroundFX";
import ScrollProgress from "@/components/ScrollProgress";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora", weight: ["400", "500", "600", "700", "800"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", weight: ["400", "500", "600", "700"] });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", weight: ["400", "500"] });

export const metadata: Metadata = {
  title: "AEVORA Technologies — Software, Cloud, AI & Digital Engineering",
  description:
    "AEVORA Technologies is the software & digital engineering subdivision of Ananta Infratech Solutions. 24+ IT services built with React, Next.js, TypeScript, Cloud, AI and MongoDB.",
  icons: { icon: "/aevora-logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen bg-[#050507] text-[#f5f5f7] antialiased">
        <ScrollProgress />
        <BackgroundFX />
        {children}
      </body>
    </html>
  );
}

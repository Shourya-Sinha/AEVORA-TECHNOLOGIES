import type { Metadata } from "next";
import "./globals.css";
// Self-hosted fonts via Fontsource (network-independent, production-safe).
import "@fontsource/sora/400.css";
import "@fontsource/sora/500.css";
import "@fontsource/sora/600.css";
import "@fontsource/sora/700.css";
import "@fontsource/sora/800.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/orbitron/400.css";
import "@fontsource/orbitron/500.css";
import "@fontsource/orbitron/600.css";
import "@fontsource/orbitron/700.css";
import "@fontsource/orbitron/800.css";
import "@fontsource/jetbrains-mono/500.css";
import BackgroundFX from "@/components/BackgroundFX";
import DotCanvasBackground from "@/components/DotCanvasBackground";
import ScrollProgress from "@/components/ScrollProgress";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";

export const metadata: Metadata = {
  title: {
    default: "AEVORA Technologies — Software, Cloud, AI & Digital Engineering",
    template: "%s · AEVORA Technologies",
  },
  description:
    "AEVORA Technologies is the software & digital engineering subdivision of Ananta Infratech Solutions. 24+ IT services built with React, Next.js, TypeScript, Cloud, AI and MongoDB.",
  metadataBase: new URL("https://aevora.technology"),
  alternates: { canonical: "https://aevora.technology" },
  keywords: [
    "AEVORA Technologies",
    "software development",
    "Next.js",
    "React",
    "TypeScript",
    "cloud engineering",
    "AI",
    "MongoDB",
    "Ananta Infratech Solutions",
    "IT services India",
  ],
  icons: { icon: "/aevora-logo.png" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aevora.technology",
    siteName: "AEVORA Technologies",
    title: "AEVORA Technologies — Engineering the Next Digital Frontier",
    description:
      "The software & digital engineering subdivision of Ananta Infratech Solutions. 24+ IT services across software, cloud, AI, security and enterprise systems.",
    images: [{ url: "/aevora-logo.png", width: 512, height: 512, alt: "AEVORA Technologies" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AEVORA Technologies — Engineering the Next Digital Frontier",
    description:
      "Software, cloud, AI & digital engineering. A subdivision of Ananta Infratech Solutions.",
    images: ["/aevora-logo.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AEVORA Technologies",
  description:
    "Software & digital engineering subdivision of Ananta Infratech Solutions.",
  url: "https://aevora.technology",
  logo: "https://aevora.technology/aevora-logo.png",
  parentOrganization: {
    "@type": "Organization",
    name: "Ananta Infratech Solutions",
    url: "https://anantanfratechsolutions.com/",
  },
  email: "support@anantanfratechsolutions.com",
  telephone: "+91-7488348576",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Patna",
    addressRegion: "Bihar",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-transparent text-[#FFFFFF] antialiased">
        <Preloader />
        <CustomCursor />
        <ScrollProgress />
        <BackgroundFX />
        <DotCanvasBackground />
        <div className="relative z-10 min-h-screen">{children}</div>
      </body>
    </html>
  );
}

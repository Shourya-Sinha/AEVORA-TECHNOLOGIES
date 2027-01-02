import type { Metadata } from "next";
import "./globals.css";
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
import "@fontsource/jetbrains-mono/500.css";
import DotCanvasBackground from "@/components/DotCanvasBackground";
import CustomCursor from "@/components/CustomCursor";
import { PRELOADER_HTML, PRELOADER_SCRIPT } from "@/lib/preloaderInline";

export const metadata: Metadata = {
  title: { default: "AEVORA Technologies | Digital Engineering", template: "%s · AEVORA Technologies" },
  description: "AEVORA Technologies is the software, cloud and AI division of Ananta Infratech Solutions. We engineer software, digital products, enterprise platforms and secure infrastructure.",
  metadataBase: new URL("https://aevora.technology"),
  alternates: { canonical: "https://aevora.technology" },
  icons: { icon: "/aevora-logo.png" },
  openGraph: { type: "website", locale: "en_IN", url: "https://aevora.technology", siteName: "AEVORA Technologies", title: "AEVORA Technologies | Digital Engineering", description: "Software, AI, cloud and secure digital engineering." },
};

const organization = {
  "@context": "https://schema.org", "@type": "Organization", name: "AEVORA Technologies",
  description: "Software, cloud and AI division of Ananta Infratech Solutions.",
  url: "https://aevora.technology", logo: "https://aevora.technology/aevora-logo.png",
  parentOrganization: { "@type": "Organization", name: "Ananta Infratech Solutions", url: "https://anantanfratechsolutions.com/" },
  email: "support@anantanfratechsolutions.com", telephone: "+91-7488348576",
  address: { "@type": "PostalAddress", addressLocality: "Patna", addressRegion: "Bihar", addressCountry: "IN" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><head><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} /></head>
    <body>
      {/*
        The preloader is rendered as raw HTML with an inline driver script
        (NOT a React component). The script runs the moment the HTML is parsed
        — before React hydrates — so the 0→100 progress bar + number advance
        with zero dependency on React re-render or hydration timing. This
        eliminates the recurring "stuck at 0%" stall in real browsers.
        React never owns this DOM, so hydration cannot patch or reset it.
      */}
      <div id="aevora-preloader" dangerouslySetInnerHTML={{ __html: PRELOADER_HTML }} />
      <script dangerouslySetInnerHTML={{ __html: PRELOADER_SCRIPT }} />
      <CustomCursor />
      <div className="app-content">
        <DotCanvasBackground />
        <div className="app-page-content">{children}</div>
      </div>
    </body>
  </html>;
}

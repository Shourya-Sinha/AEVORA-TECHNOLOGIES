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
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";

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
  parentOrganization: { "@type": "Organization", name: "Ananta Infratech Solutions", url: "https://anantainfratechsolutions.com/" },
  email: "support@anantainfratechsolutions.com", telephone: "+91-7488348576",
  address: { "@type": "PostalAddress", addressLocality: "Patna", addressRegion: "Bihar", addressCountry: "IN" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><head><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} /></head>
    <body>
      <Preloader />
      <CustomCursor />
      <div className="app-content">
        <DotCanvasBackground />
        <div className="app-page-content">{children}</div>
      </div>
    </body>
  </html>;
}

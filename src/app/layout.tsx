import type { Metadata } from "next";
import { Anton, Space_Grotesk, IBM_Plex_Mono, Caveat } from "next/font/google";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ViewfinderCursor } from "@/components/ui/ViewfinderCursor";
import { SiteHeader } from "@/components/ui/SiteHeader";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const caveat = Caveat({
  weight: ["700"],
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hvdcreative4os.in"),
  title: "HVD — Content that converts.",
  description:
    "Strategy. Content. Design. Digital chaos. BASED ON EARTH. AVAILABLE WORLDWIDE.",
  openGraph: {
    title: "HVD — Content that converts.",
    description:
      "Strategy. Content. Design. Digital chaos. BASED ON EARTH. AVAILABLE WORLDWIDE.",
    url: "/",
    siteName: "HVD",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "HVD — Content that converts.",
    description:
      "Strategy. Content. Design. Digital chaos. BASED ON EARTH. AVAILABLE WORLDWIDE.",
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
      className={`${anton.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable} ${caveat.variable}`}
    >
      <body className="bg-cream text-charcoal font-sans antialiased">
        <a href="#main-content" className="hvd-skip-link">
          Skip to content
        </a>
        <SmoothScroll>
          <ProgressBar />
          <ViewfinderCursor />
          <SiteHeader />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}

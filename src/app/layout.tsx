import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { buildJsonLd } from "@/lib/schema";
import RevealObserver from "@/components/RevealObserver";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  keywords: [
    "Isaam Ansari",
    "Isaam",
    "isaamansari",
    "Head of Engineering",
    "Trillet AI",
    "VECTOR AI",
    "Engineering leader",
    "AI products",
    "Voice AI",
    "Agentic AI",
    "Abu Dhabi",
  ],
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "profile",
    firstName: site.givenName,
    lastName: site.familyName,
    username: "isaam",
    title: site.title,
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#EEECE6" },
    { media: "(prefers-color-scheme: dark)", color: "#0F0F0D" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${archivo.variable} ${mono.variable}`}>
      <head>
        {/* Flag JS before paint so reveal animations never hide content from no-JS readers or crawlers */}
        {/* Theme = actual daylight in Abu Dhabi (or the visitor's 12-hour skip this session). Runs before paint: no flash. */}
        <script dangerouslySetInnerHTML={{ __html: `(function(){var r=document.documentElement;r.classList.add('js');var t='light';try{t=sessionStorage.getItem('theme');if(!t){var h=+new Intl.DateTimeFormat('en-GB',{hour:'numeric',hourCycle:'h23',timeZone:'Asia/Dubai'}).format(new Date());t=h>=6&&h<18?'light':'dark'}}catch(e){}r.dataset.theme=t||'light'})()` }} />
        <link rel="alternate" type="text/markdown" title="llms.txt" href="/llms.txt" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()) }}
        />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}

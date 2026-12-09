import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Martian_Mono } from "next/font/google";
import Script from "next/script";
import "@/styles/site.css";

// Self-hosted by next/font. site.css reads these as --font-instrument / --font-martian and follows them with
// its own tuned Arial fallbacks, so next/font's generated fallback is turned off.
const instrument = Instrument_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-instrument",
  display: "swap",
  adjustFontFallback: false,
});
const martian = Martian_Mono({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-martian",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.coastalvanguard.com"),
  title: {
    default: "Coastal Vanguard | Custom software for clinics, sales and service teams",
    template: "%s | Coastal Vanguard",
  },
  description:
    "Custom software for the rules your business runs on: portals, approvals, pricing, payouts and connected tools. Clinic systems designed around HIPAA safeguards.",
  openGraph: { type: "website", siteName: "Coastal Vanguard", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f5f6f8",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // The inline script below adds the `js` class before first paint (it arms the drawing and sticky-bar
    // styles), so <html>'s class differs from the server render on purpose.
    <html lang="en" className={`${instrument.variable} ${martian.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        {children}
        {/* All page behaviour (order engine, brief form, menu, sticky bar, drawings). Runs after hydration;
            each block only acts when its own elements are on the page. */}
        <Script src="/site.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}

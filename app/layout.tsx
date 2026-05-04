import type { Metadata } from "next";
import { Inter, Fraunces, IBM_Plex_Mono, Caveat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mako | AI Office of the CFO for Indian manufacturers",
  description:
    "One intelligent system that runs your entire finance function. Bookkeeping, month-end close, job costing, compliance, cash flow, and government schemes. Built for mid-size factories. Coming soon.",
  openGraph: {
    title: "Mako | AI Office of the CFO for Indian manufacturers",
    description:
      "One intelligent system that runs your entire finance function. Bookkeeping, month-end close, job costing, compliance, cash flow, and government schemes. Built for mid-size factories. Coming soon.",
    type: "website",
    siteName: "Mako",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mako | AI Office of the CFO for Indian manufacturers",
    description:
      "One intelligent system that runs your entire finance function. Bookkeeping, month-end close, job costing, compliance, cash flow, and government schemes. Built for mid-size factories. Coming soon.",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} ${ibmPlexMono.variable} ${caveat.variable}`}>
      <body>{children}</body>
    </html>
  );
}

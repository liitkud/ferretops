import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/ui/Sidebar";
import DemoModeNotice from "@/components/ui/DemoModeNotice";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://complyaigent.ferretops.dev",
  ),
  title: {
    default: "FerretOPS — Policy operations",
    template: "%s | FerretOPS",
  },
  description:
    "Turn policy documents into checks for code changes, review uncertain findings, and keep a record of decisions.",
  keywords: [
    "FerretOPS",
    "compliance",
    "governance",
    "policy operations",
    "pre-push checks",
    "compliance workflow",
  ],
  authors: [{ name: "FerretOPS Team" }],
  creator: "FerretOPS",
  publisher: "FerretOPS",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://complyaigent.ferretops.dev",
    siteName: "FerretOPS",
    title: "FerretOPS — Policy operations",
    description: "Turn policy documents into checks for code changes and review uncertain findings.",
  },
  twitter: {
    card: "summary_large_image",
    title: "FerretOPS — Policy operations",
    description: "Turn policy documents into checks for code changes and review uncertain findings.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistMono.variable} ${inter.variable} min-h-full antialiased`}>
      <body>
        {/*
        THESIS: A quality traveler moves every policy source through named stations toward a defensible verdict; the product refuses the generic KPI dashboard.
        OWN-WORLD: Paper field cards, dark ink, one clay signal, and connected checkpoints; dense rules stay readable without ornament.
        STORY: Operators see what entered the system, what needs judgment, and what was decided. Developers test changes against those rules.
        FIRST VIEWPORT: A fixed workspace rail anchors a wide work surface; the heading and action lead, followed by returned record counts, the staged workflow, and review work.
        FORM: Industrial quality traveler, world candidate 4 (d6ab5cff); route candidate 3 (1d84a7dc).
        FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
        */}
        <a className="sr-only focus:not-sr-only" href="#main-content">Skip to content</a>
        <div className="app-frame">
          <Sidebar />
          <div className="app-content" id="main-content">
            <DemoModeNotice />
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Space_Grotesk, Fira_Code } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: '--font-space-grotesk' });
const firaCode = Fira_Code({ subsets: ["latin"], variable: '--font-fira-code' });

export const metadata: Metadata = {
  title: {
    default: "Aureon | Engineering the Modern Web",
    template: "%s | Aureon",
  },
  description: "A digital garden exploring software architecture, product design, and scalable platforms.",
  openGraph: {
    title: "Aureon",
    description: "Engineering the Modern Web",
    url: "https://aureon.dev", // Using dummy URL for now
    siteName: "Aureon",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aureon",
    description: "Engineering the Modern Web",
    creator: "@tushar",
  },
};

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${firaCode.variable} font-sans min-h-screen bg-background flex flex-col`}>
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

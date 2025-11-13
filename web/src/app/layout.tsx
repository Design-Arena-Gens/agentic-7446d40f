import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Atlas Export & Trading",
    template: "%s | Atlas Export & Trading",
  },
  description:
    "End-to-end export solutions: sourcing, compliance, logistics, and last?mile delivery.",
  metadataBase: new URL("https://agentic-7446d40f.vercel.app"),
  openGraph: {
    title: "Atlas Export & Trading",
    description:
      "End-to-end export solutions: sourcing, compliance, logistics, and last?mile delivery.",
    url: "https://agentic-7446d40f.vercel.app",
    siteName: "Atlas Export & Trading",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Atlas Export & Trading",
    description:
      "End-to-end export solutions: sourcing, compliance, logistics, and last?mile delivery.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-dvh bg-zinc-50 text-zinc-900`}
      >
        <header className="sticky top-0 z-50 border-b border-zinc-200/70 bg-white/80 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
            <Link href="/" className="font-semibold tracking-tight">
              Atlas Export & Trading
            </Link>
            <nav className="hidden gap-6 text-sm md:flex">
              <Link href="/services" className="hover:text-zinc-700">Services</Link>
              <Link href="/markets" className="hover:text-zinc-700">Markets</Link>
              <Link href="/about" className="hover:text-zinc-700">About</Link>
              <Link href="/contact" className="hover:text-zinc-700">Contact</Link>
            </nav>
            <Link
              href="/contact"
              className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
            >
              Get a Quote
            </Link>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-10 md:py-16">{children}</main>
        <footer className="mt-8 border-t border-zinc-200/70 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-zinc-600">
            ? {new Date().getFullYear()} Atlas Export & Trading. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}

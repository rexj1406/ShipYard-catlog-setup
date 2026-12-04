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
  title: "ShipYard | Gear for the everyday",
  description: "Explore considered gear for people who build, run, and explore.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <header className="site-header">
          <nav className="nav-shell" aria-label="Main navigation">
            <Link className="brand" href="/">ShipYard</Link>
            <Link className="nav-link" href="/#catalog">Catalog</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}

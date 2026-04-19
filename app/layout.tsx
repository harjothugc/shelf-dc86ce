import type { Metadata } from "next";
import { Space_Grotesk, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "700"],
});

const body = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Shelf — Personal Reading List",
    template: "%s · Shelf",
  },
  description:
    "Shelf is a dark-themed, no-login reading tracker for adding, searching, filtering, and managing books locally.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <div className="background-mesh" aria-hidden />
        <div className="background-noise" aria-hidden />
        {children}
      </body>
    </html>
  );
}
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Casa Verde — AI CMO",
  description: "AI-powered marketing command center"
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
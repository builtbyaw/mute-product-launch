import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "MUTE | Designed for the life outside your screen",
  description:
    "A premium minimalist dumbphone for essential tools only: calls, messages, directions, notes, music, calendar, alarm, timer, and hotspot.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <PageTransition>{children}</PageTransition>
        <Footer />
      </body>
    </html>
  );
}

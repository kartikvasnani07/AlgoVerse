import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { CommandPalette } from "@/components/command-palette";
import "./globals.css";

export const metadata: Metadata = {
  title: "AlgoVerse | See Every Algorithm Think",
  description:
    "A premium algorithm visualization platform with animated explanations, comparisons, and learning tools."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        <Navbar />
        {children}
        <CommandPalette />
      </body>
    </html>
  );
}

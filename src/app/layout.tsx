import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Malva Amsterdam — South African Fusion",
  description:
    "A hidden gem in the heart of Amsterdam. South African fusion cuisine crafted with warmth, bold flavours, and heartfelt hospitality. Rooseveltlaan 67, Amsterdam.",
  openGraph: {
    title: "Malva Amsterdam — South African Fusion",
    description:
      "Bold South African fusion flavours in the heart of Amsterdam.",
    images: ["/images/667e3e6423e9c8b040d3dc61_Malva Open Graph.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className={`${geistSans.variable} antialiased`}>
      <body className="grain">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Inframe - Visual Storytelling & Video Production",
  description: "Award-winning video production and creative agency. We create compelling visual content that tells your story and connects with your audience.",
  keywords: ["video production", "videography", "creative agency", "visual storytelling", "commercial videos", "documentary", "post-production"],
  authors: [{ name: "Inframe" }],
  openGraph: {
    title: "Inframe - Visual Storytelling & Video Production",
    description: "Award-winning video production and creative agency. We create compelling visual content that tells your story and connects with your audience.",
    type: "website",
    locale: "en_US",
    siteName: "Inframe",
  },
  twitter: {
    card: "summary_large_image",
    title: "Inframe - Visual Storytelling & Video Production",
    description: "Award-winning video production and creative agency.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

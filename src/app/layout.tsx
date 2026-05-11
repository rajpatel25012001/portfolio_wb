import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Raj Patel — AI-First Full Stack Developer | Portfolio",
  description:
    "Raj Patel is a Computer Science Engineering student, MERN Stack Developer, Frontend Engineer, and AI enthusiast building premium digital experiences with modern web technologies.",
  keywords: [
    "Raj Patel",
    "Full Stack Developer",
    "Frontend Engineer",
    "MERN Stack",
    "AI Developer",
    "React",
    "Next.js",
    "Portfolio",
  ],
  authors: [{ name: "Raj Patel" }],
  openGraph: {
    title: "Raj Patel — AI-First Full Stack Developer",
    description:
      "Premium portfolio of Raj Patel — building the future with code and AI.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Raj Patel — AI-First Full Stack Developer",
    description:
      "Premium portfolio of Raj Patel — building the future with code and AI.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

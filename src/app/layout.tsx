import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/providers/theme-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : 'https://resistance-go.vercel.app'),
  title: {
    default: "Resistance OS — Don't manage tasks. Understand resistance.",
    template: "%s | Resistance OS",
  },
  description:
    "Traditional productivity apps ask what you need to do. Resistance OS asks what is stopping you from making progress. Understand your behavior patterns and break through resistance.",
  keywords: [
    "productivity",
    "resistance",
    "behavior patterns",
    "self-improvement",
    "task management",
    "mental health",
    "journaling",
  ],
  authors: [{ name: "Resistance OS" }],
  creator: "Resistance OS",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Resistance OS",
    title: "Resistance OS — Don't manage tasks. Understand resistance.",
    description:
      "Understand your behavior patterns and break through resistance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Resistance OS",
    description:
      "Don't manage tasks. Understand resistance.",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "FDwoHvhSG4R5gty00ICgd133piYKPwuSYSTXdhVjJdE",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="noise-overlay" suppressHydrationWarning>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

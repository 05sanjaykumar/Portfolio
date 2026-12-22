// app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { cn } from "@/lib/utils";
import { profile } from "@/lib/data";
import { ThemeProvider } from "next-themes";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

const title = `${profile.name} · ${profile.role}`;
const description = profile.summary;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sanjaybuilds.com"),
  title,
  description,
  keywords: [
    "Sanjay Kumar S",
    "Sanjay Builds",
    "AI Agent Engineer",
    "Full-stack Engineer",
    "Backend Engineer",
    "AI Engineer",
    "Voice AI",
    "LLM agents",
    "MCP",
    "Pipecat",
    "LiveKit",
    "FastAPI",
    "Next.js",
    "TypeScript",
    "Python",
  ],
  openGraph: {
    title,
    description,
    url: "https://www.sanjaybuilds.com",
    siteName: "Sanjay Builds",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Sanjay Builds logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon_io/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon_io/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/favicon_io/apple-touch-icon.png",
  },
  manifest: "/favicon_io/site.webmanifest",
};

export const viewport: Viewport = {
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          inter.variable,
          jetbrains.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}

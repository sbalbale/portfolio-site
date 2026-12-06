import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Github, Linkedin } from "lucide-react";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { client } from "../../lib/sanity";
import { getSiteSettingsQuery } from "../../lib/queries";

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Sean Balbale | Portfolio",
  description:
    "Sean Balbale is a senior at Trinity College pursuing a dual B.S. in Electrical & Computer Engineering and Computer Science.",
  icons: {
    icon: [
      // Primary: Adaptive SVG for modern browsers
      { url: "/favicon.svg", type: "image/svg+xml" },
      // Fallbacks: Specific PNG sizes for older browsers/tabs
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      // Legacy: The .ico file for IE and old bookmarking tools
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      // Crucial for iOS users who "Add to Home Screen"
      { url: "/apple-touch-icon.png", sizes: "180x180" },
    ],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await client.fetch(getSiteSettingsQuery).catch(() => null);
  const copyrightText =
    settings?.copyrightText || `© ${new Date().getFullYear()} Sean Balbale`;
  const githubUrl = settings?.githubUrl || "https://github.com/seanbalbale";
  const linkedinUrl =
    settings?.linkedinUrl || "https://linkedin.com/in/seanbalbale";

  return (
    <html
      lang="en"
      className={`${plexSans.variable} ${plexMono.variable} h-full antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />

          {children}

          <footer className="w-full border-t border-line bg-background py-8 px-6 md:px-8 mt-auto">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="font-mono text-xs text-muted tabular-nums text-center md:text-left">
                {copyrightText}
              </div>
              <div className="flex items-center gap-1">
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="grid place-items-center w-9 h-9 rounded-lg text-muted hover:text-foreground hover:bg-raised transition-colors duration-150 ease-standard"
                  >
                    <Github className="w-[18px] h-[18px]" strokeWidth={1.5} />
                  </a>
                )}
                {linkedinUrl && (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="grid place-items-center w-9 h-9 rounded-lg text-muted hover:text-foreground hover:bg-raised transition-colors duration-150 ease-standard"
                  >
                    <Linkedin className="w-[18px] h-[18px]" strokeWidth={1.5} />
                  </a>
                )}
              </div>
            </div>
          </footer>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

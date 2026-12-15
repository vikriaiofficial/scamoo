import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileAppShell } from "@/components/MobileAppShell";
import { LanguageProvider } from "@/context/LanguageContext";
import { AuthProvider } from "@/context/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Scamoo — Spot Scams Before You Pay",
  description:
    "Check suspicious links, Instagram pages, ads, apps, chitfunds, and screenshots with AI analysis, community reports, and Scamoo team investigations.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Scamoo",
  },
};

export const viewport: Viewport = {
  themeColor: "#002B70",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FFFBF7] text-slate-900 pb-20 md:pb-0">
        <AuthProvider>
          <LanguageProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <MobileAppShell />
          </LanguageProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

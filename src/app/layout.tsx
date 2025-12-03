import type { Metadata } from "next";
import "./globals.css";
import { Syne } from "next/font/google";
import Header from "@/components/sections/header";
import { ReactLenis, useLenis } from 'lenis/react'
import LenisProvider from "./providers/LenisProvider";
import Footer from "@/components/sections/footer";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Oluwafemi Onabule | Frontend & WordPress Developer",
    template: "%s — Oluwafemi Onabule",
  },
  description: "Oluwafemi Onabule is a frontend & wordpress web developer with over 5 years of experience.",
  metadataBase: new URL("https://your-domain.com"),

  icons: {
    icon: "/icon.png",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    title: "Oluwafemi Onabule — Frontend & WordPress Developer",
    description: "Showcasing the work and skills of Oluwafemi Onabule.",
    url: "https://your-domain.com",
    siteName: "Oluwafemi Onabule",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Oluwafemi Onabule — Frontend & WordPress Developer",
    description: "Showcasing the work and skills of Oluwafemi Onabule.",
    images: ["/og-image.png"],
    creator: "@dev_femi",
  },

  keywords: [
    "Responsive Web Design",
    "Fast Loading Websites",
    "Web Developer in Lagos",
    "Frontend Developer",
    "WordPress Developer",
    "JavaScript Developer",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={syne.variable}>
        <LenisProvider>
          <Header />
          {children}
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}

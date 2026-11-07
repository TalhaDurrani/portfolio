import type { Metadata } from "next";

import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";

import { MessageCircle } from "lucide-react";

import Navbar from "@/components/Navbar";

import Footer from "@/components/Footer";

import Effects from "@/components/Effects";

import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const display = Space_Grotesk({
  subsets: ["latin"],

  variable: "--font-display",
});

const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Talha Durrani | Full Stack Engineer at Sigma Square",

  description:
    "Full Stack Engineer at Sigma Square specializing in React, Next.js, TypeScript, Supabase, and Odoo/ERP development. Building scalable web and mobile products with AI-assisted workflows.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"

      className={`${inter.variable} ${display.variable} ${mono.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <Effects>
          <Navbar />

          {children}

          <a
            className="whatsapp glass"

            href="https://wa.me/923074278786"

            target="_blank"

            rel="noreferrer"

            aria-label="Contact on WhatsApp"
          >
            <MessageCircle size={21} />
          </a>

          <Footer />
        </Effects>
      </body>
    </html>
  );
}

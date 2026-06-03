import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import { Inter } from 'next/font/google';
import { MessageCircle } from 'lucide-react';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Talha Durrani | Digital Architect & Enterprise Strategist',
  description:
    'Specializing in high-performance Full-Stack ecosystems, luminous UI/UX engineering, and certified Odoo ERP architecture.',
};

function WhatsAppButton() {
  return (
    <Link
      href="https://wa.me/923074278786"
      target="_blank"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <div className="relative">
        {/* Glow */}
        <div className="absolute inset-0 rounded-full bg-primary/40 blur-xl opacity-70 group-hover:opacity-100 transition" />

        {/* Button */}
        <div className="cyber-glass w-14 h-14 rounded-full flex items-center justify-center border border-primary/30 hover:scale-110 transition-transform duration-300 shadow-lg">
          <MessageCircle className="text-primary w-6 h-6" />
        </div>

        {/* Pulse */}
        <span className="absolute inset-0 rounded-full border border-primary/30 animate-ping" />
      </div>
    </Link>
  );
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-background text-white min-h-screen flex flex-col">
        <Navbar />

        <div className="flex-grow">{children}</div>

        {/* WhatsApp Button */}
        <WhatsAppButton />

        <footer className="py-24 px-6 border-t border-white/5 bg-black/20">
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center gap-12">

              <div className="text-3xl font-black tracking-[ -0.05em] text-gradient">
                Talha Durrani
              </div>

              <div className="flex gap-12 text-muted-foreground text-[10px] font-black uppercase tracking-[0.3em]">
                <a
                  href="https://www.linkedin.com/in/talha-durrani-29a3813bb/"
                  target="_blank"
                  className="hover:text-primary transition-colors"
                >
                  LinkedIn
                </a>

                <a
                  href="https://github.com"
                  target="_blank"
                  className="hover:text-primary transition-colors"
                >
                  GitHub
                </a>

                <a
                  href="https://wa.me/923074278786"
                  target="_blank"
                  className="hover:text-primary transition-colors"
                >
                  WhatsApp
                </a>
              </div>

              <p className="text-muted-foreground/30 text-[10px] font-bold uppercase tracking-widest">
                © {new Date().getFullYear()} Talha Durrani. Engineered for the Next Era.
              </p>

            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
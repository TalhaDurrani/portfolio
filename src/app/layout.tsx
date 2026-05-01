import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Talha Durrani | Digital Architect & Odoo Strategist',
  description: 'Specializing in high-performance Full-Stack ecosystems, UI/UX engineering, and certified Odoo ERP architecture.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-background text-white min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow">
          {children}
        </div>
        <footer className="py-12 px-6 border-t border-white/5 bg-black/20">
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="text-2xl font-bold tracking-tighter text-gradient">TALHA.DURRANI</div>
              <div className="flex gap-8 text-muted-foreground text-sm font-medium">
                <a href="https://linkedin.com" className="hover:text-primary transition-colors">LinkedIn</a>
                <a href="https://github.com" className="hover:text-primary transition-colors">GitHub</a>
                <a href="https://twitter.com" className="hover:text-primary transition-colors">Twitter</a>
              </div>
              <p className="text-muted-foreground/40 text-xs">
                © {new Date().getFullYear()} Talha Durrani. Engineered for the Next Era.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Talha Durrani | Digital Architect & Enterprise Strategist',
  description: 'Specializing in high-performance Full-Stack ecosystems, luminous UI/UX engineering, and certified Odoo ERP architecture.',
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
        <footer className="py-24 px-6 border-t border-white/5 bg-black/20">
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center gap-12">
              <div className="text-3xl font-black tracking-[ -0.05em] text-gradient">TALHA.DURRANI</div>
              <div className="flex gap-12 text-muted-foreground text-[10px] font-black uppercase tracking-[0.3em]">
                <a href="https://linkedin.com" className="hover:text-primary transition-colors">LinkedIn</a>
                <a href="https://github.com" className="hover:text-primary transition-colors">GitHub</a>
                <a href="https://twitter.com" className="hover:text-primary transition-colors">Twitter</a>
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
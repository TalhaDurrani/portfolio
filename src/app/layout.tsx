
import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Talha Durrani | Architect of the Digital Future',
  description: 'Full Stack Developer, UI/UX Designer, and Odoo ERP Expert. Engineering exquisite digital realities.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-[#0B020B] text-white">
        {children}
      </body>
    </html>
  );
}

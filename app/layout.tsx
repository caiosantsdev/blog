import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog do Caio',
  description: 'Artigos sobre desenvolvimento web, TypeScript, React e carreira',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="antialiased bg-slate-50 min-h-screen flex flex-col">{children}</body>
    </html>
  );
}

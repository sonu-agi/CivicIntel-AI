import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Civic Intelligence Platform",
  description: "AI-driven Government Admin Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} font-sans`}>
      <body className="flex h-screen overflow-hidden bg-[var(--color-background)]">
        {/* Sidebar */}
        <aside className="w-64 flex-shrink-0 glass border-r border-white/5 hidden md:flex flex-col">
          <div className="h-16 flex items-center px-6 border-b border-white/5">
            <h1 className="text-xl font-bold text-gradient tracking-tight">Civic AI</h1>
          </div>
          <nav className="flex-1 p-4 space-y-2">
            <a href="#" className="flex items-center px-4 py-2.5 text-sm font-medium bg-primary/10 text-primary rounded-xl transition-colors">
              Dashboard
            </a>
            <a href="#" className="flex items-center px-4 py-2.5 text-sm font-medium text-text-muted hover:bg-surface-hover hover:text-text-main rounded-xl transition-colors">
              Complaints Map
            </a>
            <a href="#" className="flex items-center px-4 py-2.5 text-sm font-medium text-text-muted hover:bg-surface-hover hover:text-text-main rounded-xl transition-colors">
              AI Analytics
            </a>
          </nav>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col h-full overflow-hidden">
          {/* Topbar */}
          <header className="h-16 glass border-b border-white/5 flex items-center justify-between px-6 shrink-0">
            <div className="flex items-center text-sm font-medium text-text-muted">
              Overview
            </div>
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-accent p-[1px]">
                <div className="w-full h-full rounded-full bg-surface border border-white/10 flex items-center justify-center text-xs font-bold">
                  A
                </div>
              </div>
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 overflow-auto p-6 scroll-smooth">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

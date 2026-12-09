import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { ShieldCheck, LayoutDashboard, MapPinned, BarChart3, Menu } from "lucide-react";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "CivicIntel AI Platform",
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
        <aside className="w-64 flex-shrink-0 bg-surface border-r border-border hidden md:flex flex-col shadow-sm">
          <div className="h-16 flex items-center px-6 border-b border-border">
            <h1 className="text-xl font-bold text-gradient tracking-tight flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-primary" /> CivicIntel AI
            </h1>
          </div>
          <nav className="flex-1 p-4 space-y-2">
            <Link href="/" className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium bg-primary/10 text-primary-hover rounded-xl transition-colors">
              <LayoutDashboard className="w-4 h-4" /> Community Overview
            </Link>
            <Link href="/reports" className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-text-muted hover:bg-surface-hover hover:text-text-main rounded-xl transition-colors">
              <MapPinned className="w-4 h-4" /> Citizen Reports
            </Link>
            <Link href="/analytics" className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-text-muted hover:bg-surface-hover hover:text-text-main rounded-xl transition-colors">
              <BarChart3 className="w-4 h-4" /> Resolution Analytics
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col h-full overflow-hidden">
          {/* Topbar */}
          <header className="h-16 bg-surface border-b border-border flex items-center justify-between px-6 shrink-0 shadow-sm">
            <div className="flex items-center gap-4 text-sm font-medium text-text-muted">
              <Menu className="w-5 h-5 md:hidden" /> Overview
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

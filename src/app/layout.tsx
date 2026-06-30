import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "策略紀律－ETF 漲跌提醒",
  description: "策略紀律－ETF 漲跌提醒 App — 隱私權政策與服務條款",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-Hant">
      <body className="min-h-screen flex flex-col font-sans antialiased">
        <header className="border-b border-white/10">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <Link href="/privacy" className="text-lg font-bold text-[#22D3EE]">
              策略紀律－ETF 漲跌提醒
            </Link>
            <div className="flex gap-6 text-sm">
              <Link
                href="/privacy"
                className="text-white/70 transition-colors hover:text-white"
              >
                隱私權政策
              </Link>
              {/* <Link
                href="/terms"
                className="text-white/70 transition-colors hover:text-white"
              >
                服務條款
              </Link> */}
            </div>
          </nav>
        </header>

        <main className="flex-1 mx-auto w-full max-w-[720px] px-6 py-12">
          <div className="rounded-2xl bg-[#1A1F26] p-6 sm:p-10">{children}</div>
        </main>

        <footer className="border-t border-white/10 py-6 text-center text-sm text-white/40">
          &copy; 2026 PTalk. All rights reserved. &middot;{" "}
          <a
            href="mailto:connect.ptalk@gmail.com"
            className="hover:text-white/60 transition-colors"
          >
            connect.ptalk@gmail.com
          </a>
        </footer>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "建築法規学習アプリ",
  description: "建築基準法・関連法規の学習とクイズ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-6">
            <Link href="/" className="text-lg font-bold text-gray-900 shrink-0">
              建築法規
            </Link>
            <nav className="flex gap-4 text-sm">
              <Link
                href="/law"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                条文ブラウザ
              </Link>
              <Link
                href="/quiz"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                クイズ
              </Link>
            </nav>
          </div>
        </header>
        <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}

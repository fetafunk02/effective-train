import type { Metadata } from "next";
import { Noto_Serif_JP, Zen_Kaku_Gothic_New } from "next/font/google"; // Removed unused imports
import "./globals.css";
import { BottomNav } from "@/components/layout/BottomNav";
import { WalkProvider } from "@/context/WalkContext";

const notoSerifJP = Noto_Serif_JP({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const zenKaku = Zen_Kaku_Gothic_New({
  variable: "--font-zen-kaku",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Nawabari | ナワバリ",
  description: "大人のための、動く散歩絵本",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${notoSerifJP.variable} ${zenKaku.variable} antialiased min-h-screen flex flex-col`}>
        <WalkProvider>
          <main className="flex-1 pb-20 relative">
            {/* Background texture overlay */}
            <div className="pointer-events-none fixed inset-0 z-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-multiply"></div>
            {children}
          </main>
          <BottomNav />
        </WalkProvider>
      </body>
    </html>
  );
}

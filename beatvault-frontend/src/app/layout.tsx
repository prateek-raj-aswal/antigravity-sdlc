import type { Metadata } from "next";
import "./globals.css";
import AudioPlayer from "@/components/AudioPlayer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BeatVault - Premium Audio Marketplace",
  description: "Buy high quality beats and sample packs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header className="header">
            <Link href="/" className="logo">BeatVault</Link>
            <nav style={{display: 'flex', gap: '2rem', fontWeight: 600}}>
              <Link href="/">Discover</Link>
              <Link href="#">Kits</Link>
              <Link href="#">Beats</Link>
              <Link href="/cart" style={{color: 'var(--accent-color)'}}>Cart</Link>
            </nav>
          </header>
          {children}
        </div>
        <AudioPlayer />
      </body>
    </html>
  );
}

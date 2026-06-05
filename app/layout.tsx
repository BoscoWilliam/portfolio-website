import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { getProfile } from "@/lib/content";

export const metadata: Metadata = {
  title: "Personal Portfolio",
  description: "A no-watermark portfolio website with a TinaCMS editor."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const profile = getProfile();

  return (
    <html lang="zh-CN">
      <body>
        <header className="site-header">
          <Link href="/" className="brand" aria-label={`${profile.name} 首页`}>
            <span>{profile.name}</span>
          </Link>
          <nav className="nav-links" aria-label="主导航">
            <Link href="/projects/">作品</Link>
            <Link href="/about/">关于</Link>
            <Link href="/contact/">联系</Link>
            <a href="/admin/" className="admin-link">
              后台
            </a>
          </nav>
        </header>
        {children}
        <footer className="site-footer">
          <div>
            <strong>{profile.name}</strong>
            <p>{profile.footerText}</p>
          </div>
          <nav aria-label="社交链接">
            {profile.socialLinks.map((link) => (
              <a href={link.url} key={link.label} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </nav>
        </footer>
      </body>
    </html>
  );
}

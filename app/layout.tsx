import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "圣经网络｜连接全球青少年的查经社群",
  description: "跨越距离，一起读懂信仰。面向全球青少年的线上圣经研读社群。",
  openGraph: {
    title: "圣经网络｜跨越距离，一起读懂信仰",
    description: "连接全球青少年的线上圣经研读社群。",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "圣经网络" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "圣经网络｜跨越距离，一起读懂信仰",
    description: "连接全球青少年的线上圣经研读社群。",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hans">
      <body>{children}</body>
    </html>
  );
}

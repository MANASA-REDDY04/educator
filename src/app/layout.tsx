import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import { siteContent } from "@/content/siteContent";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: siteContent.meta.title,
  description: siteContent.meta.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable}`}>
      <body className="bg-[#FAF8F5] text-[#1E293B] antialiased selection:bg-[#F6C343]/40">
        {children}
      </body>
    </html>
  );
}

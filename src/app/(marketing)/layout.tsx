import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { ThemeInitScript } from "@/components/layout/ThemeToggle";

export const metadata: Metadata = {
  title: { default: "AXIOMTECH · Digital Innovation & Engineering", template: "%s · AXIOMTECH" },
  description: "AXIOMTECH is a digital innovation and engineering company building custom software, AI solutions, web applications, automation systems, and digital products.",
  openGraph: { siteName: "AXIOMTECH", title: "AXIOMTECH · Digital Innovation & Engineering" },
};

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeInitScript />
      </head>
      <body className="bg-[#eef2f7] text-slate-900 antialiased dark:bg-navy-950 dark:text-slate-100">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import { ThemeInitScript } from "@/components/layout/ThemeToggle";

export const metadata: Metadata = {
  title: { default: "AXIOMTECH Company Hub", template: "%s · AXIOMTECH Hub" },
  description: "Central control center for AXIOMTECH projects, products, departments, development and documents.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><ThemeInitScript /></head>
      <body>{children}</body>
    </html>
  );
}

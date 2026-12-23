import type { Metadata } from "next";
import { CompanyNavbar } from "@/components/public/CompanyNavbar";

export const metadata: Metadata = {
  title: { default: "AXIOMTECH · Digital Innovation & Engineering", template: "%s · AXIOMTECH" },
  description: "AXIOMTECH is a digital innovation and engineering company building custom software, AI solutions, web applications, automation systems, and digital products.",
};

export default function CompanyLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <CompanyNavbar />
      <main id="main-content">{children}</main>
    </>
  );
}

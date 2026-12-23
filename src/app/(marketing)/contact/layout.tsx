import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact AXIOMTECH. Email: techaxiom0@gmail.com.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}

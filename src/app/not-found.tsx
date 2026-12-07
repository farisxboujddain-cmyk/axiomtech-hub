import Link from "next/link";
import { LogoMark } from "@/components/ui/icons";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-navy-950 p-6">
      <div className="text-center">
        <div className="mb-6 flex justify-center"><LogoMark size={64} /></div>
        <p className="eyebrow">404 · AXIOMTECH Company Hub</p>
        <h1 className="display text-4xl font-extrabold text-white">Page not found</h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-navy-100/80">The page you requested does not exist in the AXIOMTECH hub, or the project may have been removed.</p>
        <div className="mt-7 flex justify-center gap-3">
          <Link href="/" className="btn btn-accent">Go to Overview</Link>
          <Link href="/projects" className="btn bg-white/10 text-white hover:bg-white/20">Browse projects</Link>
        </div>
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <div className="topo mx-auto max-w-5xl px-4 py-28 text-center sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">404 · Off trail</p>
      <h1 className="mt-3 text-4xl font-bold">This page doesn&apos;t exist.</h1>
      <p className="mt-6 text-sm"><Link href="/" className="text-accent hover:underline">Go home</Link> · <Link href="/blog/" className="text-accent hover:underline">Read the blog</Link></p>
    </div>
  );
}

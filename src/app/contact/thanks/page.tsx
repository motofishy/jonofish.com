import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Message sent", robots: { index: false } };

export default function Thanks() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <h1 className="text-3xl font-bold">Thanks, your message is on its way.</h1>
      <p className="mt-3 text-muted">I&apos;ll get back to you soon.</p>
      <p className="mt-8 text-sm"><Link href="/" className="text-accent hover:underline">← Back home</Link> · <Link href="/blog/" className="text-accent hover:underline">Read the blog</Link></p>
    </div>
  );
}

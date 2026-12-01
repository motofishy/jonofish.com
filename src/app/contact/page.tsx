import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { site, ogBase } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Jon Fish.",
  alternates: { canonical: "/contact/" },
  openGraph: { type: "website", ...ogBase, url: "/contact/", title: "Contact", description: "Get in touch with Jon Fish." },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-bold">Get in touch</h1>
      <p className="mt-3 text-muted">
        Questions, projects or just want to talk marketing? Send a note and I&apos;ll get back to you. You can also find me on{" "}
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">LinkedIn</a>.
      </p>
      <div className="mt-8"><ContactForm /></div>
    </div>
  );
}

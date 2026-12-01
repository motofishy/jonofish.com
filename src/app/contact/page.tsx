import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { site, ogBase } from "@/content/site";

const TITLE = "Contact a Las Vegas Digital Marketing Leader";

const CONTACT_DESCRIPTION =
  "Contact Jon Fish, a Las Vegas digital marketing leader, about search, paid media, analytics or a project. Send a message or connect on LinkedIn.";

export const metadata: Metadata = {
  title: TITLE,
  description: CONTACT_DESCRIPTION,
  alternates: { canonical: "/contact/" },
  openGraph: { type: "website", ...ogBase, url: "/contact/", title: TITLE, description: CONTACT_DESCRIPTION },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-bold">Get in touch</h1>
      <p className="mt-3 text-muted">
        Questions, projects or just want to talk marketing? Send a note and I&apos;ll get back to you. You can also find me on{" "}
        <a href={site.linkedin} target="_blank" rel="me noopener noreferrer" className="text-accent underline underline-offset-4">LinkedIn</a>.
      </p>
      <div className="mt-8"><ContactForm /></div>
    </div>
  );
}

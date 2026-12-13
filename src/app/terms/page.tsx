import type { Metadata } from "next";
import Link from "next/link";
import { ogBase } from "@/content/site";

const TITLE = "Terms of Service";
const DESCRIPTION = "Terms that apply to jonofish.com and to digital marketing services from Jon Fish (Fishy PPC).";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/terms/" },
  openGraph: { type: "website", ...ogBase, url: "/terms/", title: TITLE, description: DESCRIPTION },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-bold">Terms of Service</h1>
      <p className="mt-3 text-sm text-muted">Last updated: December 13, 2026</p>
      <div className="prose-post mt-8">
        <p>
          These terms apply to jonofish.com and to services from Jon Fish, doing business as Fishy PPC (&quot;I&quot;,
          &quot;me&quot;).
        </p>

        <h2>Services</h2>
        <p>
          I provide paid search and digital advertising management, including Google Ads management, reporting and
          conversion tracking setup. Each client agreement sets out the specific work and fees.
        </p>

        <h2>Internal tools</h2>
        <p>
          I use internal software, including tools that connect to the Google Ads API, to deliver my services. These tools
          are for my own use only and are not offered to the public. See the <Link href="/privacy/">Privacy Policy</Link>{" "}
          for how they handle data.
        </p>

        <h2>Client responsibilities</h2>
        <p>
          Clients authorize me to access their advertising and analytics accounts. Clients stay responsible for their ad
          spend, billing and compliance with Google&apos;s advertising policies.
        </p>

        <h2>No guarantees</h2>
        <p>
          Advertising results depend on many things outside my control. I do not guarantee specific rankings, traffic or
          conversions.
        </p>

        <h2>Limitation of liability</h2>
        <p>
          To the fullest extent the law allows, I am not liable for indirect or consequential damages arising from use of
          this website or my services.
        </p>

        <h2>Changes</h2>
        <p>I may update these terms. The date at the top shows the latest version.</p>

        <h2>Contact</h2>
        <p>
          Questions? <Link href="/contact/">Contact me</Link>.
        </p>
      </div>
    </div>
  );
}

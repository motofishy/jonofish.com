import type { Metadata } from "next";
import Link from "next/link";
import { ogBase } from "@/content/site";

const TITLE = "Privacy Policy";
const DESCRIPTION =
  "How Jon Fish (Fishy PPC) handles information on jonofish.com and in the internal tools used to manage clients' Google Ads accounts.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/privacy/" },
  openGraph: { type: "website", ...ogBase, url: "/privacy/", title: TITLE, description: DESCRIPTION },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-bold">Privacy Policy</h1>
      <p className="mt-3 text-sm text-muted">Last updated: December 13, 2026</p>
      <div className="prose-post mt-8">
        <p>
          This policy explains how Jon Fish, doing business as Fishy PPC (&quot;I&quot;, &quot;me&quot;), handles information
          on jonofish.com and in the internal software I use to manage advertising for clients (the &quot;Tool&quot;).
        </p>

        <h2>Information the Tool accesses</h2>
        <p>
          The Tool connects to Google Ads, Google Analytics and Google Tag Manager through Google&apos;s OAuth 2.0 sign-in. It
          only accesses accounts that I am authorized to manage for my clients. That can include campaign settings,
          performance metrics, conversion settings and analytics reports.
        </p>

        <h2>How that information is used</h2>
        <p>
          I use this data only to manage, report on and improve my clients&apos; advertising. I do not sell, rent or share
          Google user data with third parties. I do not use it to build advertising profiles or to train AI or machine
          learning models.
        </p>

        <h2>Google API Services User Data Policy</h2>
        <p>
          The Tool&apos;s use and transfer of information received from Google APIs follows the{" "}
          <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>

        <h2>Storage and security</h2>
        <p>
          OAuth credentials are stored only on my own secured devices. Report data is kept only as long as it is needed
          for client reporting. Only I, and any contractors working for me under the same rules, can use the Tool.
        </p>

        <h2>Revoking access</h2>
        <p>
          You can revoke the Tool&apos;s access to your Google account at any time at{" "}
          <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">
            myaccount.google.com/permissions
          </a>
          . Clients can also remove my manager account&apos;s link in Google Ads.
        </p>

        <h2>This website</h2>
        <p>
          jonofish.com may use Google Analytics to understand site traffic. You can opt out with the{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
            Google Analytics Opt-out Browser Add-on
          </a>
          . If you send a message through the contact form, I use what you send only to reply to you.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about this policy? <Link href="/contact/">Contact me</Link>.
        </p>
      </div>
    </div>
  );
}

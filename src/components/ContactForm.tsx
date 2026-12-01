"use client";

import Script from "next/script";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

type Status = "idle" | "sending" | "error";

declare global {
  interface Window {
    hcaptcha?: {
      reset: () => void;
      render: (container: HTMLElement, params: { sitekey: string; theme?: "dark" | "light" }) => string | number;
    };
  }
}

export function ContactForm() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const captchaRef = useRef<HTMLDivElement>(null);

  // The Web3Forms script only scans for .h-captcha on first load; after a client-side
  // remount we must render the widget ourselves.
  useEffect(() => {
    const el = captchaRef.current;
    if (el && window.hcaptcha && el.childElementCount === 0) {
      window.hcaptcha.render(el, { sitekey: "50b2fe65-b00b-4b9e-ad62-3ba471098be2", theme: "dark" });
    }
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!data["h-captcha-response"]) {
      setStatus("error");
      setError("Please complete the CAPTCHA.");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success === true) {
        router.push("/contact/thanks/");
        return;
      }
      throw new Error(json.message || `Request failed (${res.status})`);
    } catch (err) {
      // hCaptcha tokens are single-use; force a fresh solve before retry
      window.hcaptcha?.reset();
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const field = "mt-1 w-full rounded-md border border-line bg-raised px-3 py-2 text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <Script src="https://web3forms.com/client/script.js" strategy="afterInteractive" />
      <input type="hidden" name="access_key" value={site.web3formsKey} />
      <input type="hidden" name="subject" value="New message from jonofish.com" />
      <input type="hidden" name="from_name" value="jonofish.com contact form" />
      <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

      <label className="block text-sm">Name
        <input name="name" required maxLength={100} autoComplete="name" className={field} />
      </label>
      <label className="block text-sm">Email
        <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
      </label>
      <label className="block text-sm">Message
        <textarea name="message" required rows={6} maxLength={5000} className={field} />
      </label>

      <div ref={captchaRef} className="h-captcha" data-captcha="true" data-theme="dark" />

      {status === "error" && (
        <p role="alert" className="text-sm text-red-300">Your message didn&apos;t send: {error} Please try again.</p>
      )}

      <button type="submit" disabled={status === "sending"} className="rounded bg-accent px-5 py-2.5 font-semibold text-bg hover:brightness-110 disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

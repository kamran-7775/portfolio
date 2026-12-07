"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** Copies the email address and confirms it for a moment. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-paper/30 px-6 font-mono text-xs uppercase tracking-wider transition-colors hover:border-paper hover:bg-paper hover:text-ink"
    >
      {copied ? <Check className="size-4 text-flame" /> : <Copy className="size-4" />}
      <span aria-live="polite">{copied ? "Copied!" : "Copy email"}</span>
    </button>
  );
}

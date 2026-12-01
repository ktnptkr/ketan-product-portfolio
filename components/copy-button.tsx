"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyButton({ value, label = "Copy email" }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }
  return <button className="icon-link copy-control" type="button" onClick={copy} aria-label={label}>
    {copied ? <Check size={17} /> : <Copy size={17} />}
    <span className="copy-toast" role="status">{copied ? "Copied to clipboard" : label}</span>
  </button>;
}

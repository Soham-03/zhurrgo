"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(code);
        } catch {}
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }}
      className="group inline-flex items-center gap-3 rounded-full border-2 border-dashed border-forest-700/40 bg-beige-100 py-2 pl-5 pr-2 font-mono text-sm font-bold tracking-widest text-forest-800 transition hover:border-forest-700"
    >
      {code}
      <span className="grid h-8 w-8 place-items-center rounded-full bg-forest-700 text-beige-50">
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      </span>
    </button>
  );
}

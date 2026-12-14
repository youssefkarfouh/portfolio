"use client";

import { useState } from "react";

export function CopyEmail({
  email,
  labels,
  className,
}: {
  email: string;
  labels: [copy: string, copied: string];
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={className}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          location.href = `mailto:${email}`;
        }
      }}
    >
      {copied ? labels[1] : labels[0]}
    </button>
  );
}

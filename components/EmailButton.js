"use client";

import { useState } from "react";

const EMAIL = "rogilleadrian.acogido@hcdc.edu.ph";

export default function EmailButton() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy my email:", EMAIL);
    }
  };

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(
    "Hello Adi"
  )}`;

  return (
    <div className="email-actions">
      <a
        href={gmailUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn"
      >
        Email Me
      </a>
      <button onClick={copyEmail} className="btn btn-outline">
        {copied ? "Copied ✓" : "Copy Email"}
      </button>
    </div>
  );
}
"use client";

import { useState } from "react";
import { resendMagicLink } from "@/app/auth/actions";

export default function ResendLink({ email }: { email?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  async function handleResend() {
    if (!email || status === "sending") return;
    setStatus("sending");

    const result = await resendMagicLink(email);
    setStatus(result.error ? "error" : "sent");
  }

  return (
    <div className="flex w-full items-center justify-center gap-1.5">
      <span className="text-[13px] text-text-muted">
        Didn&apos;t receive the email?
      </span>
      <button
        onClick={handleResend}
        disabled={status === "sending" || !email}
        className="text-[13px] font-medium text-brand hover:underline disabled:opacity-50"
      >
        {status === "sending"
          ? "Sending..."
          : status === "sent"
            ? "Sent!"
            : "Resend link"}
      </button>
    </div>
  );
}

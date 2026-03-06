"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Send, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { signInWithMagicLink } from "@/app/auth/actions";

export default function LoginForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const result = await signInWithMagicLink(formData);

    if (result.error) {
      setPending(false);
      setError(result.error);
    } else {
      router.push(`/magic?email=${encodeURIComponent(result.email!)}`);
    }
  }

  return (
    <>
      <form className="flex w-full flex-col gap-4" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-2">
          <Label
            htmlFor="email"
            className="text-sm font-medium text-text-primary"
          >
            Email Address
          </Label>
          <div className="flex h-10 items-center gap-2.5 rounded-md border border-field-border bg-white px-3">
            <Mail className="h-4 w-4 shrink-0 text-input-icon" />
            <Input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@company.com"
              className="h-full border-0 bg-transparent px-0 text-sm text-text-primary shadow-none placeholder:text-input-icon focus-visible:ring-0"
            />
          </div>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <Button
          type="submit"
          disabled={pending}
          className="h-10 gap-2.5 rounded-md bg-brand text-sm font-medium text-white hover:bg-brand-dark disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
          {pending ? "Sending..." : "Send Magic Link"}
        </Button>
      </form>

      <div className="flex w-full items-start gap-2.5 rounded-lg border border-field-border bg-white px-4 py-3">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-light" />
        <p className="text-[13px] leading-[1.5] text-text-muted">
          We&apos;ll email you a secure link that logs you in instantly. No
          password to remember.
        </p>
      </div>
    </>
  );
}

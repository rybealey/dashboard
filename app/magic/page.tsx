import Link from "next/link";
import { ShieldCheck, Lock, MailCheck, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import LogoIcon from "../components/LogoIcon";
import MeshPattern from "../components/MeshPattern";
import ResendLink from "../components/ResendLink";

export default async function MagicLinkSentPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email } = await searchParams;

  return (
    <div className="flex min-h-screen">
      {/* Brand Panel */}
      <div className="relative hidden w-[640px] shrink-0 items-center justify-center bg-gradient-to-b from-brand via-brand-mid to-brand-sage lg:flex">
        <MeshPattern />
        <div className="relative z-10 flex flex-col items-center gap-10 px-16 py-20">
          <div className="flex flex-col items-center gap-8">
            <LogoIcon />
            <h1
              className="font-display text-5xl font-bold tracking-tight text-white"
              style={{ letterSpacing: "-0.5px" }}
            >
              impeccabyte
            </h1>
            <p className="text-base tracking-wide text-white/80">
              Secure, passwordless authentication
            </p>
          </div>
          <Separator className="w-[60px] bg-white/[.27]" />
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-white/60" />
              <span className="text-xs font-medium text-white/60">
                Bank-level security
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-white/60" />
              <span className="text-xs font-medium text-white/60">
                256-bit encryption
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Panel */}
      <div className="flex flex-1 items-center justify-center bg-surface px-6 py-16 lg:px-20 lg:py-16">
        <div className="flex w-full max-w-[420px] flex-col items-center gap-8">
          {/* Mobile Logo */}
          <div className="flex flex-col items-center gap-4 lg:hidden">
            <LogoIcon />
            <h1 className="font-display text-3xl font-bold tracking-tight text-brand">
              impeccabyte
            </h1>
          </div>

          {/* Icon Circle — 72x72, radius:36, bg:#5C6B5E14 */}
          <div className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-brand/[.08]">
            <MailCheck className="h-8 w-8 text-brand" />
          </div>

          {/* Header Group — gap:12 */}
          <div className="flex w-full flex-col items-center gap-3">
            <span className="text-[11px] font-semibold tracking-[3px] text-brand-light">
              CHECK YOUR EMAIL
            </span>
            <h2 className="text-[28px] font-light text-text-primary">
              Magic link sent!
            </h2>
            <p className="w-full text-center text-sm leading-[1.6] text-text-muted">
              We&apos;ve sent a secure sign-in link to your email address. Click
              the link in the email to continue.
            </p>
          </div>

          {/* Steps Card — radius:8, padding:20, gap:16, stroke:#D4D4D4 */}
          <div className="flex w-full flex-col gap-4 rounded-lg border border-field-border bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white">
                1
              </div>
              <p className="text-sm leading-[1.5] text-text-primary">
                Open the email from Impeccabyte
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white">
                2
              </div>
              <p className="text-sm leading-[1.5] text-text-primary">
                Click the secure sign-in link
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white">
                3
              </div>
              <p className="text-sm leading-[1.5] text-text-primary">
                You&apos;ll be signed in automatically
              </p>
            </div>
          </div>

          {/* Resend Row */}
          <ResendLink email={email} />

          {/* Divider — "or" */}
          <div className="flex w-full items-center gap-4">
            <Separator className="flex-1 bg-divider" />
            <span className="text-xs font-medium text-input-icon">or</span>
            <Separator className="flex-1 bg-divider" />
          </div>

          {/* Back Button — h:40, radius:6, stroke:#D4D4D4 */}
          <Button
            variant="outline"
            className="h-10 w-full gap-2 rounded-md border-field-border bg-white text-sm font-medium text-brand hover:bg-gray-50 hover:text-brand"
            asChild
          >
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Back to Sign In
            </Link>
          </Button>

          {/* Help Text */}
          <p className="w-full text-center text-xs leading-[1.5] text-input-icon">
            The link will expire in 10 minutes. Check your spam folder if you
            don&apos;t see the email.
          </p>
        </div>
      </div>
    </div>
  );
}

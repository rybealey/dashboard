import Link from "next/link";
import { ChartBar, Zap, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import LogoIcon from "../components/LogoIcon";
import MeshPattern from "../components/MeshPattern";
import RegisterForm from "../components/RegisterForm";

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen">
      {/* Brand Panel */}
      <div className="relative hidden w-[640px] shrink-0 items-center justify-center bg-gradient-to-bl from-brand via-brand-mid to-brand-sage lg:flex">
        <MeshPattern />
        <div className="relative z-10 flex flex-col items-center gap-10 px-16 py-20">
          <div className="flex flex-col items-center gap-8">
            <LogoIcon />
            <h1 className="font-display text-5xl font-bold tracking-tight text-white" style={{ letterSpacing: "-0.5px" }}>
              impeccabyte
            </h1>
            <p className="text-base tracking-wide text-white/80">
              Start managing your finances smarter
            </p>
          </div>
          <Separator className="w-[60px] bg-white/[.27]" />
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <ChartBar className="h-5 w-5 text-white/60" />
              <span className="text-[13px] font-medium text-white/60">
                Real-time financial dashboards
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Zap className="h-5 w-5 text-white/60" />
              <span className="text-[13px] font-medium text-white/60">
                Automated invoicing &amp; payments
              </span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-white/60" />
              <span className="text-[13px] font-medium text-white/60">
                Bank-level security &amp; encryption
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Form Panel */}
      <div className="flex flex-1 items-center justify-center bg-surface px-6 py-12 lg:px-20 lg:py-12">
        <div className="flex w-full max-w-[400px] flex-col items-center gap-8">
          {/* Mobile Logo */}
          <div className="flex flex-col items-center gap-4 lg:hidden">
            <LogoIcon />
            <h1 className="font-display text-3xl font-bold tracking-tight text-brand">
              impeccabyte
            </h1>
          </div>

          {/* Header */}
          <div className="flex w-full flex-col items-center gap-3">
            <span className="text-[11px] font-semibold tracking-[3px] text-brand-light">
              GET STARTED
            </span>
            <h2 className="text-[28px] font-light text-text-primary">
              Create your account
            </h2>
            <p className="w-full text-center text-sm leading-[1.6] text-text-muted">
              Fill in your details below and we&apos;ll send a magic link to
              your email to get started.
            </p>
          </div>

          <RegisterForm />

          {/* Divider */}
          <div className="flex w-full items-center gap-4">
            <Separator className="flex-1 bg-divider" />
            <span className="text-xs font-medium text-text-placeholder">
              Already have an account?
            </span>
            <Separator className="flex-1 bg-divider" />
          </div>

          <Button
            variant="outline"
            className="h-10 w-full rounded-md border-field-border bg-white text-sm font-medium text-brand hover:bg-gray-50 hover:text-brand"
            asChild
          >
            <Link href="/">Sign In</Link>
          </Button>

          <p className="w-full text-center text-xs leading-[1.5] text-text-placeholder">
            By creating an account, you agree to our Terms of Service and
            Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}

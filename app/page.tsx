import Link from "next/link";
import { redirect } from "next/navigation";
import { ShieldCheck, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import LogoIcon from "./components/LogoIcon";
import MeshPattern from "./components/MeshPattern";
import LoginForm from "./components/LoginForm";
import { createClient } from "@/lib/supabase/server";
import BusinessSelector from "./components/BusinessSelector";

export default async function RootPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
    const { data: applications } = await supabase
      .from("businesses_applications")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    const apps = applications ?? [];

    // Show Business Selector if user has at least one submitted or approved application
    const hasApplicationOnFile = apps.some(
      (a) => a.is_submitted || a.is_approved === true
    );

    if (hasApplicationOnFile) {
      return <BusinessSelector user={user} applications={apps} />;
    }

    // Otherwise redirect to apply flow
    redirect("/apply?step=1");
  }

  // Unauthenticated users see the login page
  return (
    <div className="flex min-h-screen">
      {/* Brand Panel */}
      <div className="relative hidden w-[640px] shrink-0 items-center justify-center bg-gradient-to-br from-brand via-brand-light to-brand-sage lg:flex">
        <MeshPattern />
        <div className="relative z-10 flex flex-col items-center gap-10 px-16 py-20">
          <div className="flex flex-col items-center gap-8">
            <LogoIcon />
            <h1 className="font-display text-5xl font-bold tracking-tight text-white" style={{ letterSpacing: "-0.5px" }}>
              impeccabyte
            </h1>
            <p className="text-base tracking-wide text-white/80">
              Financial technology for growing businesses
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

      {/* Form Panel */}
      <div className="flex flex-1 items-center justify-center bg-surface px-6 py-16 lg:px-20 lg:py-16">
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
              WELCOME BACK
            </span>
            <h2 className="text-[28px] font-light text-text-primary">
              Sign in to your account
            </h2>
            <p className="w-full text-center text-sm leading-[1.6] text-text-muted">
              Enter your email address and we&apos;ll send you a secure magic
              link to sign in — no password needed.
            </p>
          </div>

          <LoginForm />

          {/* Divider */}
          <div className="flex w-full items-center gap-4">
            <Separator className="flex-1 bg-divider" />
            <span className="text-xs font-medium text-text-placeholder">
              New here?
            </span>
            <Separator className="flex-1 bg-divider" />
          </div>

          <Button
            variant="outline"
            className="h-10 w-full rounded-md border-field-border bg-white text-sm font-medium text-brand hover:bg-gray-50 hover:text-brand"
            asChild
          >
            <Link href="/register">Get Started</Link>
          </Button>

          <p className="w-full text-center text-xs leading-[1.5] text-text-placeholder">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}

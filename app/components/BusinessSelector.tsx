import Link from "next/link";
import { Building2, Plus, ArrowRight, LoaderCircle } from "lucide-react";
import { signOut } from "@/app/auth/actions";
import type { ApplicationRow } from "@/lib/types/application";
import type { User } from "@supabase/supabase-js";

function StatusBadge({ app }: { app: ApplicationRow }) {
  if (!app.is_submitted) {
    return (
      <span className="flex items-center gap-1.5 rounded-xl bg-text-muted/10 px-2.5 py-1 text-xs font-medium text-text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-text-muted" />
        Draft
      </span>
    );
  }
  if (app.is_approved === true) {
    return (
      <span className="flex items-center gap-1.5 rounded-xl bg-brand/[.08] px-2.5 py-1 text-xs font-medium text-brand">
        <span className="h-1.5 w-1.5 rounded-full bg-brand" />
        Approved
      </span>
    );
  }
  if (app.is_approved === false) {
    return (
      <span className="flex items-center gap-1.5 rounded-xl bg-red-500/10 px-2.5 py-1 text-xs font-medium text-red-500">
        <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
        Denied
      </span>
    );
  }
  return (
    <span className="flex items-center gap-1.5 rounded-xl bg-gold/[.13] px-2.5 py-1 text-xs font-medium text-gold">
      <span className="h-1.5 w-1.5 rounded-full bg-gold" />
      Pending
    </span>
  );
}

function CardAction({ app }: { app: ApplicationRow }) {
  if (!app.is_submitted) {
    return (
      <Link
        href="/apply?step=1"
        className="flex h-10 w-full items-center justify-center gap-2 rounded-md border border-divider bg-white text-sm font-medium text-text-muted hover:bg-gray-50"
      >
        Continue Draft
        <ArrowRight className="h-4 w-4" />
      </Link>
    );
  }
  if (app.is_approved === true) {
    return (
      <Link
        href="/"
        className="flex h-10 w-full items-center justify-center gap-2 rounded-md bg-brand text-sm font-medium text-white hover:bg-brand-dark"
      >
        Manage
        <ArrowRight className="h-4 w-4" />
      </Link>
    );
  }
  if (app.is_approved === false) {
    return (
      <Link
        href="/apply/denied"
        className="flex h-10 w-full items-center justify-center gap-2 rounded-md border border-divider bg-white text-sm font-medium text-red-500 hover:bg-gray-50"
      >
        View Details
        <ArrowRight className="h-4 w-4" />
      </Link>
    );
  }
  return (
    <Link
      href="/apply/submitted"
      className="flex h-10 w-full items-center justify-center gap-2 rounded-md border border-divider bg-white text-sm font-medium text-text-muted"
    >
      <LoaderCircle className="h-4 w-4 text-gold" />
      Under Review
    </Link>
  );
}

function NavLogo() {
  return (
    <div className="relative h-8 w-8 overflow-hidden rounded-lg bg-gradient-to-br from-brand-dark via-brand-mid to-brand-sage">
      <div
        className="absolute left-[10px] top-[10px] h-[10px] w-4 rounded-sm bg-white/40"
        style={{ transform: "rotate(8deg)" }}
      />
      <div
        className="absolute left-[6px] top-[14px] h-[10px] w-4 rounded-sm bg-white"
        style={{ transform: "rotate(-3deg)" }}
      />
      <div
        className="absolute left-[8px] top-[19px] h-[1px] w-1.5 rounded-sm bg-gold"
        style={{ transform: "rotate(-3deg)" }}
      />
    </div>
  );
}

export default function BusinessSelector({
  user,
  applications,
}: {
  user: User;
  applications: ApplicationRow[];
}) {
  const firstName = user.user_metadata?.first_name;
  const lastName = user.user_metadata?.last_name;
  const displayName = firstName
    ? `${firstName}`
    : user.email?.split("@")[0];
  const initials = firstName
    ? `${firstName[0]}${lastName?.[0] ?? ""}`.toUpperCase()
    : (user.email?.[0] ?? "U").toUpperCase();

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      {/* Top Nav */}
      <nav className="flex h-16 shrink-0 items-center justify-between border-b border-divider bg-white px-12">
        <div className="flex items-center gap-2.5">
          <NavLogo />
          <span className="font-display text-xl font-bold tracking-tight text-text-primary" style={{ letterSpacing: "-0.3px" }}>
            impeccabyte
          </span>
        </div>
        <form action={signOut}>
          <button
            type="submit"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white hover:bg-brand-dark"
            title="Sign Out"
          >
            {initials}
          </button>
        </form>
      </nav>

      {/* Main Content */}
      <div className="flex flex-1 flex-col gap-8 px-20 py-12">
        {/* Page Header */}
        <div className="flex flex-col gap-2">
          <h1 className="text-[28px] font-light text-text-primary">
            Welcome back, {displayName}
          </h1>
          <p className="text-[15px] leading-relaxed text-text-muted">
            Select a business to manage, or start a new application.
          </p>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {applications.map((app) => (
            <div
              key={app.id}
              className="flex flex-col gap-4 rounded-xl border border-divider bg-white p-6"
            >
              {/* Card Top */}
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-brand/[.08]">
                  <Building2 className="h-5 w-5 text-brand" />
                </div>
                <StatusBadge app={app} />
              </div>

              {/* Card Body */}
              <div className="flex flex-col gap-1">
                <span className="text-base font-semibold text-text-primary">
                  {app.legal_name || "Untitled Application"}
                </span>
                <span className="text-[13px] text-text-muted">
                  {app.registered_dba
                    ? `DBA: ${app.registered_dba}`
                    : app.legal_classification || "No classification"}
                </span>
              </div>

              {/* Mission */}
              {app.mission_statement && (
                <p className="line-clamp-2 text-[13px] leading-relaxed text-text-muted">
                  {app.mission_statement}
                </p>
              )}

              {/* Spacer to push button to bottom */}
              <div className="mt-auto" />

              {/* Action */}
              <CardAction app={app} />
            </div>
          ))}

          {/* New Application Card */}
          <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-divider bg-white p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/[.08]">
              <Plus className="h-6 w-6 text-brand" />
            </div>
            <span className="text-base font-semibold text-text-primary">
              New Application
            </span>
            <p className="text-center text-[13px] leading-relaxed text-text-muted">
              Have another business you&apos;d like to enroll with Impeccabyte?
              Start a new application today.
            </p>
            <Link
              href="/apply?step=1"
              className="mt-auto flex h-10 w-full items-center justify-center gap-2 rounded-md border border-brand bg-white text-sm font-medium text-brand hover:bg-brand/[.04]"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

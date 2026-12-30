import Link from "next/link";

import { Logo } from "@/components/logo";
import { ModeToggle } from "@/components/mode-toggle";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="mx-auto flex min-h-svh w-full max-w-2xl flex-col px-6 py-6">
      <header className="flex items-center justify-between">
        <Logo />
        <ModeToggle />
      </header>
      <main className="flex flex-1 flex-col items-center justify-center gap-6 py-20 text-center">
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-semibold tracking-tight">Welcome to messagepilot</h1>
          <p className="text-muted-foreground">We&apos;re just getting started.</p>
        </div>
        <div className="flex gap-3">
          <Button nativeButton={false} render={<Link href="/sign-up" />}>
            Get started
          </Button>
          <Button variant="outline" nativeButton={false} render={<Link href="/sign-in" />}>
            Sign in
          </Button>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

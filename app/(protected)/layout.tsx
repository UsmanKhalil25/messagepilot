import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { requireSession } from "@/lib/session";

async function signOut() {
  "use server";

  await auth.api.signOut({ headers: await headers() });
  redirect("/sign-in");
}

export default async function ProtectedLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { user } = await requireSession();

  return (
    <div className="mx-auto flex min-h-svh max-w-5xl flex-col px-4 sm:px-6">
      <header className="flex items-center justify-between gap-4 py-4">
        <span className="font-heading font-semibold">messagepilot</span>
        <div className="flex min-w-0 items-center gap-2">
          <span className="truncate text-sm text-muted-foreground">{user.email}</span>
          <ModeToggle />
          <form action={signOut}>
            <Button type="submit" variant="outline">
              Sign out
            </Button>
          </form>
        </div>
      </header>
      <main className="flex-1 py-6">{children}</main>
    </div>
  );
}

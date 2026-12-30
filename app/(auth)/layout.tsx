import { SendIcon } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { ModeToggle } from "@/components/mode-toggle";
import { getSession } from "@/lib/session";

export default async function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  if (await getSession()) redirect("/dashboard");

  return (
    <main className="relative flex min-h-svh items-center justify-center bg-muted px-6 py-20">
      <div className="absolute top-4 right-4">
        <ModeToggle />
      </div>
      <div className="flex w-full max-w-sm flex-col gap-6">
        <Link href="/" className="flex items-center gap-2 self-center font-medium">
          <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <SendIcon className="size-4" />
          </div>
          messagepilot
        </Link>
        {children}
      </div>
    </main>
  );
}

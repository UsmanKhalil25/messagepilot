import { redirect } from "next/navigation";

import { Logo } from "@/components/logo";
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
        <Logo className="self-center" />
        {children}
      </div>
    </main>
  );
}

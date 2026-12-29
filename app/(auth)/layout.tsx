import { redirect } from "next/navigation";

import { ModeToggle } from "@/components/mode-toggle";
import { getSession } from "@/lib/session";

export default async function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  if (await getSession()) redirect("/dashboard");

  return (
    <main className="relative flex min-h-svh items-center justify-center px-6 py-20">
      <div className="absolute top-4 right-4">
        <ModeToggle />
      </div>
      {children}
    </main>
  );
}

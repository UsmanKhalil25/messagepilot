import type { Metadata } from "next";

import { requireSession } from "@/lib/session";

export const metadata: Metadata = { title: "Dashboard | messagepilot" };

export default async function DashboardPage() {
  const { user } = await requireSession();

  return (
    <div className="flex flex-col gap-1">
      <h1 className="font-heading text-2xl font-semibold tracking-tight">Dashboard</h1>
      <p className="text-muted-foreground">Signed in as {user.name}.</p>
    </div>
  );
}

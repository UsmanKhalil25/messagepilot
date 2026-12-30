import Link from "next/link";

import { MessagepilotIcon } from "@/components/icons/messagepilot";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("group/logo flex items-center gap-2 font-medium", className)}
    >
      <div className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <MessagepilotIcon />
      </div>
      messagepilot
    </Link>
  );
}

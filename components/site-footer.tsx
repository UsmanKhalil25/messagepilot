import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto flex gap-4 border-t pt-6 text-sm text-muted-foreground">
      <Link href="/privacy" className="hover:text-foreground">
        Privacy
      </Link>
      <Link href="/terms" className="hover:text-foreground">
        Terms
      </Link>
    </footer>
  );
}

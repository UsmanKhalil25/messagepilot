import { Logo } from "@/components/logo";
import { ModeToggle } from "@/components/mode-toggle";
import { SiteFooter } from "@/components/site-footer";

export default function LegalLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="mx-auto flex min-h-svh w-full max-w-2xl flex-col gap-10 px-6 py-6">
      <header className="flex items-center justify-between">
        <Logo />
        <ModeToggle />
      </header>
      <main className="typeset">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

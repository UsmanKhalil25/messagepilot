import { ModeToggle } from "@/components/mode-toggle";

export default function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className="relative flex min-h-svh items-center justify-center px-6 py-20">
      <div className="absolute top-4 right-4">
        <ModeToggle />
      </div>
      {children}
    </main>
  );
}

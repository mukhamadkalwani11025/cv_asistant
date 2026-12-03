import Link from "next/link";
import AuthButton from "@/components/AuthButton";
import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
            <Logo className="h-8 w-8" />
            <span className="hidden sm:inline">Asisten CV</span>
          </Link>
          <Link
            href="/demo"
            className="hidden text-sm font-medium text-muted hover:text-foreground sm:inline"
          >
            Contoh hasil
          </Link>
          <Link
            href="/analyze"
            className="text-sm font-medium text-muted hover:text-foreground"
          >
            Analisis
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <AuthButton />
        </div>
      </nav>
    </header>
  );
}
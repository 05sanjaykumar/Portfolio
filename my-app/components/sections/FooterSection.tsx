// components/sections/FooterSection.tsx
import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-6 text-sm text-faint sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© {currentYear} Sanjay Builds</p>
        <nav className="flex gap-4" aria-label="Legal">
          <Link href="/privacy-policy" className="hover:text-foreground">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-foreground">
            Terms
          </Link>
          <Link href="/refund-policy" className="hover:text-foreground">
            Refunds
          </Link>
        </nav>
      </div>
    </footer>
  );
}

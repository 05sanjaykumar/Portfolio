import Link from "next/link";
import { ArrowUp } from "lucide-react";

export function Footer() {
  return (
    <footer className="wrap footer">
      <p>© {new Date().getFullYear()} Sanjay Builds</p>
      <nav aria-label="Legal">
        <Link href="/privacy-policy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/refund-policy">Refunds</Link>
      </nav>
      <a href="#top" className="inline-link">Back to top <ArrowUp /></a>
    </footer>
  );
}

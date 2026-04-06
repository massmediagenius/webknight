import { Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-accent" />
          <span className="font-bold tracking-tight">WEBKNIGHT</span>
        </div>
        <div className="flex items-center gap-6 text-sm text-muted">
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
          <a href="#faq" className="hover:text-foreground transition-colors">FAQ</a>
        </div>
        <p className="text-sm text-muted">
          &copy; {new Date().getFullYear()} WEBKNIGHT. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

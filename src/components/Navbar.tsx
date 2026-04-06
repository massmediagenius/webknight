"use client";

import { useState } from "react";
import { Shield, Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <Shield className="w-7 h-7 text-accent" />
          <span className="text-xl font-bold tracking-tight">WEBKNIGHT</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm text-muted hover:text-foreground transition-colors">Features</a>
          <a href="#how-it-works" className="text-sm text-muted hover:text-foreground transition-colors">How It Works</a>
          <a href="#pricing" className="text-sm text-muted hover:text-foreground transition-colors">Pricing</a>
          <a href="#faq" className="text-sm text-muted hover:text-foreground transition-colors">FAQ</a>
          <a
            href="#pricing"
            className="bg-accent text-white text-sm font-medium px-5 py-2 rounded-full hover:bg-accent-dark transition-colors"
          >
            Get Started
          </a>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-b border-border px-6 pb-6 space-y-4">
          <a href="#features" onClick={() => setOpen(false)} className="block text-sm text-muted hover:text-foreground">Features</a>
          <a href="#how-it-works" onClick={() => setOpen(false)} className="block text-sm text-muted hover:text-foreground">How It Works</a>
          <a href="#pricing" onClick={() => setOpen(false)} className="block text-sm text-muted hover:text-foreground">Pricing</a>
          <a href="#faq" onClick={() => setOpen(false)} className="block text-sm text-muted hover:text-foreground">FAQ</a>
          <a
            href="#pricing"
            onClick={() => setOpen(false)}
            className="inline-block bg-accent text-white text-sm font-medium px-5 py-2 rounded-full"
          >
            Get Started
          </a>
        </div>
      )}
    </nav>
  );
}

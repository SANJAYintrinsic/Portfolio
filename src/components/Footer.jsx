import { ArrowUp } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="relative py-12 px-4 bg-card border-t border-border mt-12 flex items-center justify-end">
      {/* Centered content */}
      <p className="absolute left-1/2 -translate-x-1/2 text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Sanjay_S_Portfolio.co. All rights reserved.
      </p>

      {/* Arrow stays on the right */}
      <a
        href="#hero"
        className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
      >
        <ArrowUp size={20} />
      </a>
    </footer>
  );
};
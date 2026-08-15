import Link from 'next/link';
import { Menu, Search, User } from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
        
        {/* Mobile Menu Button */}
        <div className="flex md:hidden">
          <button className="text-muted-foreground hover:text-foreground">
            <Menu className="h-6 w-6" />
          </button>
        </div>

        {/* Logo */}
        <div className="flex justify-center md:justify-start">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-display font-bold text-xl tracking-tight text-foreground">
              Aureon<span className="text-primary">.</span>
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <Link href="/blog" className="text-muted-foreground hover:text-foreground transition-colors">
            Essays
          </Link>
          <Link href="/projects" className="text-muted-foreground hover:text-foreground transition-colors">
            Projects
          </Link>
          <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
            About
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center space-x-4">
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <Search className="h-5 w-5" />
          </button>
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <User className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}

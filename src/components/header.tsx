'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, ChevronDown, Mountain } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import LanguageSwitcher from './language-switcher';

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/explore', label: 'Explore Destinations' },
    { href: '/naturalization', label: 'Citizenship' },
    { href: '/resources', label: 'Resources' },
    { href: '/about', label: 'About Us'},
];

const servicesLinks = [
    { href: '/pathfinder', label: 'Visa Pathfinder' },
    { href: '/case-analyzer', label: 'AI Case Analyzer' },
    { href: '/resume-builder', label: 'AI Resume Builder' },
    { href: '/document-identifier', label: 'AI Document Identifier' },
    { href: '/translator', label: 'AI Translator' },
    { href: '/lawyer-locator', label: 'AI Lawyer Locator' },
]

export default function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <Mountain className="h-6 w-6 text-primary" />
          <span className="font-headline text-xl font-bold text-primary">Lambo Global</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm font-medium transition-colors hover:text-foreground',
                pathname === link.href ? 'text-foreground' : 'text-muted-foreground'
              )}
            >
              {link.label}
            </Link>
          ))}
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className={cn(
                        'gap-1 text-sm font-medium text-muted-foreground',
                        pathname.startsWith('/pathfinder') || pathname.startsWith('/case-analyzer') || pathname.startsWith('/resume-builder') || pathname.startsWith('/document-identifier') || pathname.startsWith('/translator') || pathname.startsWith('/lawyer-locator') || pathname.startsWith('/services') ? 'text-foreground' : 'text-muted-foreground'
                        )}>
                        <span>Services</span>
                        <ChevronDown className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                    <DropdownMenuItem asChild>
                        <Link href="/services">All Services</Link>
                    </DropdownMenuItem>
                    {servicesLinks.map((link) => (
                        <DropdownMenuItem key={link.href} asChild>
                            <Link href={link.href}>{link.label}</Link>
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LanguageSwitcher />
          <Button variant="ghost" asChild>
            <Link href="/login">Sign In</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>

        {/* Mobile Navigation */}
        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <div className="flex flex-col gap-6 p-6">
                <nav className="flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={cn(
                            'text-lg font-medium transition-colors hover:text-foreground',
                            pathname === link.href ? 'text-foreground' : 'text-muted-foreground'
                          )}
                        >
                          {link.label}
                        </Link>
                    ))}
                    <p className='text-lg font-medium text-muted-foreground pt-4'>Services</p>
                    <Link href="/services" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-muted-foreground transition-colors hover:text-foreground">All Services</Link>
                    {servicesLinks.map((link) => (
                         <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={cn(
                            'text-lg font-medium transition-colors hover:text-foreground pl-4',
                            pathname === link.href ? 'text-foreground' : 'text-muted-foreground'
                          )}
                        >
                          {link.label}
                        </Link>
                    ))}
                </nav>
              <div className="mt-auto flex flex-col gap-4">
                  <LanguageSwitcher />
                  <Button asChild>
                      <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>Sign In</Link>
                  </Button>
                   <Button asChild>
                      <Link href="/signup" onClick={() => setIsMobileMenuOpen(false)}>Sign Up</Link>
                  </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

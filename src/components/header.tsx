
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Menu, Globe, ChevronDown, Mountain } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/explore', label: 'Explore' },
  { href: '/pathfinder', label: 'Pathfinder' },
  { href: '/lawyers', label: 'Lawyers' },
  { href: '/resources', label: 'Resources' },
  { href: '/document-identifier', label: 'Document AI' },
];

function NavLinks({ isMobile = false }: { isMobile?: boolean }) {
  const pathname = usePathname();

  const LinkComponent = ({
    href,
    children,
  }: {
    href: string;
    children: ReactNode;
  }) => (
    <Link
      href={href}
      className={cn(
        'font-medium transition-colors hover:text-foreground',
        isMobile ? 'text-lg' : 'text-sm',
        pathname === href ? 'text-foreground' : 'text-muted-foreground'
      )}
    >
      {children}
    </Link>
  );

  return (
    <>
      {navLinks.map((link) => {
        if (isMobile) {
          return (
            <SheetClose asChild key={`${link.href}-mobile`}>
              <LinkComponent href={link.href}>{link.label}</LinkComponent>
            </SheetClose>
          );
        }
        return (
          <LinkComponent key={link.href} href={link.href}>
            {link.label}
          </LinkComponent>
        );
      })}
    </>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <Mountain className="h-6 w-6 text-primary" />
          <span className="font-headline text-xl font-bold text-primary">GlobalRoam</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <NavLinks />
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-1">
                <Globe className="h-4 w-4" />
                <span>EN</span>
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>English</DropdownMenuItem>
              <DropdownMenuItem>Español</DropdownMenuItem>
              <DropdownMenuItem>Français</DropdownMenuItem>
              <DropdownMenuItem>العربية</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="ghost" asChild>
            <Link href="/login">Sign In</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <div className="flex flex-col gap-6 p-6">
              <Link href="/" className="flex items-center gap-2 font-bold">
                <Mountain className="h-6 w-6 text-primary" />
                <span className="font-headline text-xl font-bold text-primary">GlobalRoam</span>
              </Link>
              <nav className="flex flex-col gap-4">
                <NavLinks isMobile />
              </nav>
              <div className="mt-auto flex flex-col gap-4">
                <SheetClose asChild>
                  <Button variant="outline" asChild>
                    <Link href="/login">Sign In</Link>
                  </Button>
                </SheetClose>
                <SheetClose asChild>
                  <Button asChild>
                    <Link href="/signup">Sign Up</Link>
                  </Button>
                </SheetClose>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

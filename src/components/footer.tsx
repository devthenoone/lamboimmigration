'use client';

import { Mountain, Twitter, Linkedin, Facebook } from 'lucide-react';
import { Link } from 'next-intl/navigation';

export default function Footer() {
  return (
    <footer className="w-full border-t bg-white">
      <div className="container mx-auto grid grid-cols-2 gap-8 px-4 py-12 md:grid-cols-5">
        <div className="col-span-2 space-y-4 pr-8 md:col-span-1">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <Mountain className="h-6 w-6 text-primary" />
            <span className="font-headline text-xl font-bold text-primary">Lambo Global</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            Your trusted partner in navigating the complexities of global migration.
          </p>
        </div>
        <div>
          <h4 className="mb-4 font-headline font-semibold">Destinations</h4>
          <ul className="space-y-2">
            <li><Link href="/explore" className="text-sm text-muted-foreground hover:text-primary">All Destinations</Link></li>
            <li><Link href="/explore/canada" className="text-sm text-muted-foreground hover:text-primary">Canada</Link></li>
            <li><Link href="/explore/germany" className="text-sm text-muted-foreground hover:text-primary">Germany</Link></li>
            <li><Link href="/explore/australia" className="text-sm text-muted-foreground hover:text-primary">Australia</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-headline font-semibold">Services</h4>
          <ul className="space-y-2">
            <li><Link href="/services" className="text-sm text-muted-foreground hover:text-primary">All Services</Link></li>
            <li><Link href="/pathfinder" className="text-sm text-muted-foreground hover:text-primary">Visa Pathfinder</Link></li>
            <li><Link href="/case-analyzer" className="text-sm text-muted-foreground hover:text-primary">Case Analyzer</Link></li>
            <li><Link href="/lawyer-locator" className="text-sm text-muted-foreground hover:text-primary">Lawyer Locator</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-headline font-semibold">Company</h4>
          <ul className="space-y-2">
            <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary">About Us</Link></li>
            <li><Link href="/resources" className="text-sm text-muted-foreground hover:text-primary">Resources</Link></li>
             <li><Link href="/dashboard" className="text-sm text-muted-foreground hover:text-primary">Client Hub</Link></li>
          </ul>
        </div>
         <div>
          <h4 className="mb-4 font-headline font-semibold">Legal</h4>
          <ul className="space-y-2">
            <li><Link href="/privacy" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
            <li><Link href="/terms" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="container mx-auto flex flex-col items-center justify-between px-4 py-4 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Lambo Global Migration Services. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <Link href="#" className="text-muted-foreground hover:text-primary" aria-label="Twitter">
              <Twitter className="h-5 w-5" />
            </Link>
             <Link href="#" className="text-muted-foreground hover:text-primary" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5" />
            </Link>
             <Link href="#" className="text-muted-foreground hover:text-primary" aria-label="Facebook">
              <Facebook className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

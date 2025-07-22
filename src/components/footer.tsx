import Link from 'next/link';
import { Mountain, Twitter, Linkedin, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full border-t bg-white">
      <div className="container mx-auto grid grid-cols-2 gap-8 px-4 py-12 md:grid-cols-4">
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
          <h4 className="mb-4 font-headline font-semibold">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link href="/explore" className="text-sm text-muted-foreground hover:text-primary">Explore</Link></li>
            <li><Link href="/pathfinder" className="text-sm text-muted-foreground hover:text-primary">Pathfinder</Link></li>
            <li><Link href="/lawyers" className="text-sm text-muted-foreground hover:text-primary">Find a Lawyer</Link></li>
            <li><Link href="/resources" className="text-sm text-muted-foreground hover:text-primary">Resources</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-headline font-semibold">Support</h4>
          <ul className="space-y-2">
            <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary">About Us</Link></li>
            <li><Link href="/faq" className="text-sm text-muted-foreground hover:text-primary">FAQ</Link></li>
            <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary">Contact Us</Link></li>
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

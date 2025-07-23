'use client';

import { usePathname } from 'next/navigation';
import { Link } from 'next-intl/navigation';
import { Mountain, Twitter, Linkedin, Facebook } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function Footer() {
  const t = useTranslations('Footer');

  return (
    <footer className="w-full border-t bg-white">
      <div className="container mx-auto grid grid-cols-2 gap-8 px-4 py-12 md:grid-cols-5">
        <div className="col-span-2 space-y-4 pr-8 md:col-span-1">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <Mountain className="h-6 w-6 text-primary" />
            <span className="font-headline text-xl font-bold text-primary">GlobalRoam</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            {t('tagline')}
          </p>
        </div>
        <div>
          <h4 className="mb-4 font-headline font-semibold">{t('destinations.title')}</h4>
          <ul className="space-y-2">
            <li><Link href="/explore" className="text-sm text-muted-foreground hover:text-primary">{t('destinations.all')}</Link></li>
            <li><Link href="/explore/canada" className="text-sm text-muted-foreground hover:text-primary">Canada</Link></li>
            <li><Link href="/explore/germany" className="text-sm text-muted-foreground hover:text-primary">Germany</Link></li>
            <li><Link href="/explore/australia" className="text-sm text-muted-foreground hover:text-primary">Australia</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-headline font-semibold">{t('services.title')}</h4>
          <ul className="space-y-2">
            <li><Link href="/services" className="text-sm text-muted-foreground hover:text-primary">{t('services.all')}</Link></li>
            <li><Link href="/pathfinder" className="text-sm text-muted-foreground hover:text-primary">{t('services.pathfinder')}</Link></li>
            <li><Link href="/case-analyzer" className="text-sm text-muted-foreground hover:text-primary">{t('services.analyzer')}</Link></li>
            <li><Link href="/lawyer-locator" className="text-sm text-muted-foreground hover:text-primary">{t('services.locator')}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-headline font-semibold">{t('company.title')}</h4>
          <ul className="space-y-2">
            <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary">{t('company.about')}</Link></li>
            <li><Link href="/resources" className="text-sm text-muted-foreground hover:text-primary">{t('company.resources')}</Link></li>
             <li><Link href="/dashboard" className="text-sm text-muted-foreground hover:text-primary">{t('company.clientHub')}</Link></li>
          </ul>
        </div>
         <div>
          <h4 className="mb-4 font-headline font-semibold">{t('legal.title')}</h4>
          <ul className="space-y-2">
            <li><Link href="/privacy" className="text-sm text-muted-foreground hover:text-primary">{t('legal.privacy')}</Link></li>
            <li><Link href="/terms" className="text-sm text-muted-foreground hover:text-primary">{t('legal.terms')}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="container mx-auto flex flex-col items-center justify-between px-4 py-4 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} GlobalRoam Migration Services. {t('copyright')}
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

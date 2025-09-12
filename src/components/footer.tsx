
'use client';

import { Twitter, Linkedin, Facebook } from 'lucide-react';
import {Link} from '@/navigation';
import { useTranslations } from 'next-intl';
import Image from 'next/image';


export default function Footer() {
  const t = useTranslations('Footer');

  return (
    <footer className="w-full border-t bg-white">
      <div className="container mx-auto grid grid-cols-2 gap-8 px-4 py-12 md:grid-cols-5">
        <div className="col-span-2 space-y-4 pr-8 md:col-span-1">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <Image src="/images/logo.jpeg" alt="Lambo Global Migration Services Logo" width={24} height={24} className="h-6 w-6 rounded-md" />
            <span className="font-headline text-xl font-bold text-primary">Lambo Global</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            {t('tagline')}
          </p>
        </div>
        <div>
          <h4 className="mb-4 font-headline font-semibold">{t('destinations')}</h4>
          <ul className="space-y-2">
            <li><Link href="/explore" className="text-sm text-muted-foreground hover:text-primary">{t('allDestinations')}</Link></li>
            <li><Link href="/explore/canada" className="text-sm text-muted-foreground hover:text-primary">{t('canada')}</Link></li>
            <li><Link href="/explore/germany" className="text-sm text-muted-foreground hover:text-primary">{t('germany')}</Link></li>
            <li><Link href="/explore/australia" className="text-sm text-muted-foreground hover:text-primary">{t('australia')}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-headline font-semibold">{t('services')}</h4>
          <ul className="space-y-2">
            <li><Link href="/services" className="text-sm text-muted-foreground hover:text-primary">{t('allServices')}</Link></li>
            <li><Link href="/pathfinder" className="text-sm text-muted-foreground hover:text-primary">{t('visaPathfinder')}</Link></li>
            <li><Link href="/case-analyzer" className="text-sm text-muted-foreground hover:text-primary">{t('caseAnalyzer')}</Link></li>
            <li><Link href="/lawyer-locator" className="text-sm text-muted-foreground hover:text-primary">{t('lawyerLocator')}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-headline font-semibold">{t('company')}</h4>
          <ul className="space-y-2">
            <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary">{t('aboutUs')}</Link></li>
            <li><Link href="/resources" className="text-sm text-muted-foreground hover:text-primary">{t('resources')}</Link></li>
             <li><Link href="/dashboard" className="text-sm text-muted-foreground hover:text-primary">{t('clientHub')}</Link></li>
          </ul>
        </div>
         <div>
          <h4 className="mb-4 font-headline font-semibold">{t('legal')}</h4>
          <ul className="space-y-2">
            <li><Link href="/privacy" className="text-sm text-muted-foreground hover:text-primary">{t('privacy')}</Link></li>
            <li><Link href="/terms" className="text-sm text-muted-foreground hover:text-primary">{t('terms')}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="container mx-auto flex flex-col items-center justify-between px-4 py-4 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            {t('copyright', {year: new Date().getFullYear()})}
          </p>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <a href="#" className="text-muted-foreground hover:text-primary" aria-label="Twitter">
              <Twitter className="h-5 w-5" />
            </a>
             <a href="#" className="text-muted-foreground hover:text-primary" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5" />
            </a>
             <a href="#" className="text-muted-foreground hover:text-primary" aria-label="Facebook">
              <Facebook className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import {createLocalizedPathnamesNavigation} from 'next-intl/navigation';
 
export const locales = ['en', 'fr'] as const;

export const pathnames = {
  '/': '/',
  '/about': {
    en: '/about',
    fr: '/a-propos'
  },
  '/case-analyzer': {
    en: '/case-analyzer',
    fr: '/analyseur-de-cas'
  },
  '/dashboard': {
    en: '/dashboard',
    fr: '/tableau-de-bord'
  },
  '/document-identifier': {
    en: '/document-identifier',
    fr: '/identificateur-de-document'
  },
  '/explore': {
    en: '/explore',
    fr: '/explorer'
  },
  '/explore/[country]': {
    en: '/explore/[country]',
    fr: '/explorer/[country]'
  },
  '/lawyer-locator': {
    en: '/lawyer-locator',
    fr: '/localisateur-avocat'
  },
  '/lawyers': {
    en: '/lawyers',
    fr: '/avocats'
  },
  '/login': {
    en: '/login',
    fr: '/connexion'
  },
  '/naturalization': {
    en: '/naturalization',
    fr: '/naturalisation'
  },
  '/naturalization/[slug]': {
    en: '/naturalization/[slug]',
    fr: '/naturalisation/[slug]'
  },
  '/pathfinder': {
    en: '/pathfinder',
    fr: '/orientation'
  },
  '/pricing': {
    en: '/pricing',
    fr: '/tarifs'
  },
  '/resources': {
    en: '/resources',
    fr: '/ressources'
  },
  '/resume-builder': {
    en: '/resume-builder',
    fr: '/constructeur-de-cv'
  },
  '/services': {
    en: '/services',
    fr: '/services'
  },
  '/signup': {
    en: '/signup',
    fr: '/inscription'
  },
  '/translator': {
    en: '/translator',
    fr: '/traducteur'
  },
  '/privacy': {
    en: '/privacy',
    fr: '/confidentialite'
  },
  '/terms': {
    en: '/terms',
    fr: '/conditions'
  }
} as const;
 
export const {Link, redirect, usePathname, useRouter} =
  createLocalizedPathnamesNavigation({locales, pathnames});

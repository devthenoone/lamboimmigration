import PricingClient from '@/app/pricing/pricing-client';
import {getTranslations} from 'next-intl/server';

export default async function PricingPage() {
  const t = await getTranslations('Pricing');
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">{t('title')}</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          {t('description')}
        </p>
      </div>
      <PricingClient />
    </div>
  );
}

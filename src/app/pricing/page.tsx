import PricingClient from '@/app/pricing/pricing-client';

export default function PricingPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Our Plans</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Choose the plan that's right for you and unlock premium features to accelerate your immigration journey.
        </p>
      </div>
      <PricingClient />
    </div>
  );
}

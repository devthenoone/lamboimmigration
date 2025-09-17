'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth, call } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { useRouter } from '@/navigation';

const plans = [
    {
        name: 'Basic',
        priceId: 'price_1PgR0GRxS3M3B7F9h9f9f9f9', // Replace with your actual Stripe Price ID for Basic
        price: '$75 - $100',
        priceSubtitle: '/one-time',
        description: 'Assistance with a single immigration form and access to free resources.',
        features: [
            'Assistance with 1 immigration form (e.g., DS-160, N-400)',
            'Access to free learning resources (guides, FAQs, blog)',
            'Quick referral option if needed',
        ],
        cta: 'Get Basic',
    },
    {
        name: 'Standard',
        priceId: 'price_1PgR1ARxS3M3B7F9j5R8fQ4Q', // Replace with your actual Stripe Price ID for Standard
        price: '$200 - $350',
        priceSubtitle: '/per case',
        description: 'Comprehensive support for multiple forms and document review.',
        features: [
            'Assistance with multiple forms (up to 3)',
            'Document checklist to avoid missing requirements',
            '1 document review & corrections',
            'Referral to trusted immigration professionals',
        ],
        cta: 'Get Standard',
    },
    {
        name: 'Premium',
        priceId: 'price_1PgR2BRxS3M3B7F9k5R8fQ4Q', // Replace with your actual Stripe Price ID for Premium
        price: '$500 - $700',
        priceSubtitle: '/package',
        description: 'End-to-end assistance with priority support and personalized referrals.',
        features: [
            'Full document preparation package (forms + organization)',
            'Priority email/chat support',
            'Access to premium educational toolkits',
            'Personalized referral to an attorney or accredited agency',
            'Follow-up support until case submission',
        ],
        cta: 'Get Premium',
    },
];

export default function PricingClient() {
  const [user] = useAuthState(auth);
  const [isLoading, setIsLoading] = useState<string | null>(null);
  const { toast } = useToast();
  const router = useRouter();

  const handleSubscribe = async (priceId: string | null) => {
    if (!priceId) return;
    if (!user) {
      router.push('/login');
      return;
    }

    setIsLoading(priceId);
    try {
      const successUrl = `${window.location.origin}/dashboard?session_id={CHECKOUT_SESSION_ID}`;
      const cancelUrl = window.location.href;
      
      const { data }: any = await call('createStripeCheckout', { priceId, successUrl, cancelUrl, mode: 'payment' });

      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error('Could not create Stripe checkout session.');
      }

    } catch (error: any) {
      toast({
        title: 'Purchase Failed',
        description: error.message || 'There was an error setting up your purchase. Please try again.',
        variant: 'destructive',
      });
      setIsLoading(null);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {plans.map((plan) => (
        <Card key={plan.name} className={`flex flex-col ${plan.name === 'Premium' ? 'border-primary shadow-lg' : ''}`}>
          <CardHeader>
            <CardTitle className="font-headline text-3xl">{plan.name}</CardTitle>
            <CardDescription>{plan.description}</CardDescription>
            <div className="flex items-baseline">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.priceSubtitle && <span className="text-muted-foreground ml-1">{plan.priceSubtitle}</span>}
            </div>
          </CardHeader>
          <CardContent className="flex-grow">
            <ul className="space-y-4">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-1" />
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>
            <Button
              className="w-full"
              disabled={!plan.priceId || isLoading === plan.priceId}
              onClick={() => handleSubscribe(plan.priceId)}
              variant={plan.name === 'Premium' ? 'default' : 'outline'}
            >
              {isLoading === plan.priceId && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {plan.cta}
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}

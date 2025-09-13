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
    name: 'Free',
    priceId: null,
    price: '$0',
    description: 'Get started with our basic tools.',
    features: [
      'Access to country guides',
      'Basic AI Chatbot assistance',
      'Explore visa options',
    ],
    cta: 'Current Plan',
  },
  {
    name: 'Pro Plan',
    // Replace with your actual Stripe Price ID for the monthly plan
    priceId: 'price_1PgQcRRxS3M3B7F9j5R8fQ4Q', 
    price: '$19',
    priceSubtitle: '/month',
    description: 'Unlock powerful AI tools and priority support.',
    features: [
      'Everything in Free, plus:',
      'AI-powered Case Analyzer',
      'AI Resume Builder',
      'AI Document Identifier',
      'AI Lawyer Locator',
      'Unlimited Translations',
      'Priority email support'
    ],
    cta: 'Upgrade to Pro',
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
      
      const { data }: any = await call('createStripeCheckout', { priceId, successUrl, cancelUrl });

      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error('Could not create Stripe checkout session.');
      }

    } catch (error: any) {
      toast({
        title: 'Subscription Failed',
        description: error.message || 'There was an error setting up your subscription. Please try again.',
        variant: 'destructive',
      });
      setIsLoading(null);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
      {plans.map((plan) => (
        <Card key={plan.name} className={`flex flex-col ${plan.name === 'Pro Plan' ? 'border-primary shadow-lg' : ''}`}>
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
                  <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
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
              variant={plan.name === 'Pro Plan' ? 'default' : 'outline'}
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

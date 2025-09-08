import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'next-intl/navigation';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

const citizenshipPaths = [
  {
    country: 'United States',
    slug: 'us-naturalization',
    description: 'Learn about the requirements and steps to become a U.S. citizen.',
    imageUrl: 'https://placehold.co/600x400.png',
    aiHint: 'USA flag citizenship'
  },
  {
    country: 'Canada',
    slug: 'canada-naturalization',
    description: 'Find out how to apply for Canadian citizenship and prepare for the test.',
    imageUrl: 'https://placehold.co/600x400.png',
    aiHint: 'Canada flag citizenship'
  },
];

export default function NaturalizationPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Path to Citizenship</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Explore detailed guides on becoming a citizen in key destination countries. We provide step-by-step instructions, eligibility criteria, and study resources to help you on your journey.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {citizenshipPaths.map((path) => (
          <Card key={path.country} className="flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl">
            <CardHeader className="p-0">
                <div className="relative h-60 w-full">
                    <Image 
                        src={path.imageUrl}
                        alt={`Citizenship in ${path.country}`}
                        data-ai-hint={path.aiHint}
                        layout="fill"
                        objectFit="cover"
                    />
                </div>
            </CardHeader>
            <CardContent className="flex-grow p-6">
              <CardTitle className="font-headline text-2xl mb-2">{path.country}</CardTitle>
              <CardDescription>{path.description}</CardDescription>
            </CardContent>
            <div className="p-6 pt-0">
              <Button asChild className="w-full">
                <Link href={`/naturalization/${path.slug}`}>
                  View Guide <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

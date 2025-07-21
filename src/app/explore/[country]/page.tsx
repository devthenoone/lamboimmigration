// src/app/explore/[country]/page.tsx

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Briefcase, GraduationCap, Building } from 'lucide-react';
import Link from 'next/link';

// Helper to format country name from URL slug
function formatCountryName(slug: string) {
  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export default function CountryPage({ params }: { params: { country: string } }) {
  const countryName = formatCountryName(params.country);

  const visaOptions = [
    {
      icon: <Briefcase className="h-8 w-8 text-primary" />,
      title: 'Skilled Worker Visa',
      description: 'For professionals with a job offer.',
    },
    {
      icon: <GraduationCap className="h-8 w-8 text-primary" />,
      title: 'Student Visa',
      description: 'For individuals planning to study.',
    },
    {
      icon: <Building className="h-8 w-8 text-primary" />,
      title: 'Business Investor Visa',
      description: 'For entrepreneurs and investors.',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12">
        <p className="text-lg text-muted-foreground">Explore Immigration Pathways</p>
        <h1 className="font-headline text-4xl font-bold md:text-5xl">
          Immigration to {countryName}
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-3xl">Visa Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {visaOptions.map((option) => (
                <Card key={option.title} className="p-4 flex items-start gap-4">
                  <div>{option.icon}</div>
                  <div>
                    <h3 className="font-semibold text-xl">{option.title}</h3>
                    <p className="text-muted-foreground">{option.description}</p>
                  </div>
                </Card>
              ))}
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Why Choose {countryName}?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <p>Strong economy and diverse job market.</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <p>High quality of life and excellent healthcare.</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <p>Welcoming to immigrants and multicultural society.</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <p>World-class education system.</p>
              </div>
              <Button asChild className="w-full mt-4">
                <Link href="/pathfinder">Check Your Eligibility</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

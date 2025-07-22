// src/app/explore/[country]/page.tsx

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Briefcase, GraduationCap, Building, ExternalLink, Globe } from 'lucide-react';
import Link from 'next/link';

// Helper to format country name from URL slug
function formatCountryName(slug: string) {
  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

const countryResources: Record<string, {name: string, url: string}[]> = {
    'canada': [
        { name: 'Immigration and Citizenship (IRCC)', url: 'https://www.canada.ca/en/immigration-refugees-citizenship.html' },
        { name: 'Find a Visa Application Centre', url: 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/contact-ircc/offices/visa-application-centres.html'}
    ],
    'germany': [
        { name: 'Make it in Germany (Official Portal)', url: 'https://www.make-it-in-germany.com/en/'},
        { name: 'Federal Foreign Office - Visa Information', url: 'https://www.auswaertiges-amt.de/en/visa-service'},
    ],
    'australia': [
        { name: 'Department of Home Affairs', url: 'https://immi.homeaffairs.gov.au/'},
    ],
    'united-states': [
        { name: 'U.S. Citizenship and Immigration Services (USCIS)', url: 'https://www.uscis.gov/' },
        { name: 'U.S. Department of State - Visa Services', url: 'https://travel.state.gov/content/travel/en/us-visas.html' }
    ],
    'new-zealand': [
        { name: 'Immigration New Zealand', url: 'https://www.immigration.govt.nz/' }
    ],
    'japan': [
        { name: 'Ministry of Foreign Affairs of Japan - Visas', url: 'https://www.mofa.go.jp/j_info/visit/visa/index.html' },
        { name: 'Immigration Services Agency of Japan', url: 'https://www.isa.go.jp/en/'}
    ],
    'netherlands': [
        { name: 'Immigration and Naturalisation Service (IND)', url: 'https://ind.nl/en' },
    ],
    'united-arab-emirates': [
        { name: 'Federal Authority for Identity and Citizenship', url: 'https://icp.gov.ae/en/' },
        { name: 'Official Portal of the UAE Government', url: 'https://u.ae/en/information-and-services/visa-and-emirates-id' }
    ],
    'china': [
        { name: 'National Immigration Administration', url: 'https://en.nia.gov.cn/' },
        { name: 'Chinese Visa Application Service Center', url: 'https://www.visaforchina.cn/' }
    ],
    'india': [
        { name: 'Bureau of Immigration', url: 'https://boi.gov.in/' },
        { name: 'e-Visa Application', url: 'https://indianvisaonline.gov.in/' }
    ],
     'united-kingdom': [
        { name: 'Visas and Immigration (GOV.UK)', url: 'https://www.gov.uk/browse/visas-immigration' }
    ]
}


export default function CountryPage({ params }: { params: { country: string } }) {
  const countryName = formatCountryName(params.country);
  const resources = countryResources[params.country] || [];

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
        <div className="lg:col-span-2 space-y-8">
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

           {resources.length > 0 && (
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-3xl flex items-center gap-2"><Globe/> Official Resources</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {resources.map((resource) => (
                        <a 
                            href={resource.url} 
                            key={resource.name}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                        >
                            <span className="font-medium">{resource.name}</span>
                            <ExternalLink className="h-5 w-5 text-muted-foreground"/>
                        </a>
                    ))}
                </CardContent>
            </Card>
           )}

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

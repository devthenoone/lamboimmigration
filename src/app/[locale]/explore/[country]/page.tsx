// src/app/explore/[country]/page.tsx

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Briefcase, GraduationCap, Building, ExternalLink, Globe, BookOpen } from 'lucide-react';
import { Link } from 'next-intl/navigation';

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

const employmentAgencies: Record<string, {name: string, url: string}[]> = {
    'canada': [
        { name: 'Randstad Canada', url: 'https://www.randstad.ca' },
        { name: 'Robert Half', url: 'https://www.roberthalf.ca/en' },
        { name: 'Adecco Canada', url: 'https://www.adecco.ca/en-ca/'}
    ],
    'germany': [
        { name: 'StepStone.de', url: 'https://www.stepstone.de/'},
        { name: 'Indeed Germany', url: 'https://de.indeed.com/'},
        { name: 'Xing Jobs', url: 'https://www.xing.com/jobs'}
    ],
    'australia': [
        { name: 'Seek', url: 'https://www.seek.com.au/'},
        { name: 'Hays Australia', url: 'https://www.hays.com.au/'},
        { name: 'Adecco Australia', url: 'https://www.adecco.com.au/'}
    ],
    'united-states': [
        { name: 'Robert Half', url: 'https://www.roberthalf.com/' },
        { name: 'Manpower', url: 'https://www.manpower.com/' },
        { name: 'Kelly Services', url: 'https://www.kellyservices.us/'}
    ],
    'new-zealand': [
        { name: 'Seek NZ', url: 'https://www.seek.co.nz/' },
        { name: 'Hays New Zealand', url: 'https://www.hays.net.nz/' },
        { name: 'Madison', url: 'https://www.madison.co.nz/'}
    ],
    'japan': [
        { name: 'Robert Walters Japan', url: 'https://www.robertwalters.co.jp/' },
        { name: 'Hays Japan', url: 'https://www.hays.co.jp/' },
        { name: 'Michael Page Japan', url: 'https://www.michaelpage.co.jp/'}
    ],
    'netherlands': [
        { name: 'Randstad Netherlands', url: 'https://www.randstad.nl/' },
        { name: 'Tempo-Team', url: 'https://www.tempo-team.nl/' },
        { name: 'Manpower Netherlands', url: 'https://www.manpower.nl/'}
    ],
    'united-arab-emirates': [
        { name: 'Michael Page UAE', url: 'https://www.michaelpage.ae/' },
        { name: 'Hays UAE', url: 'https://www.hays.ae/' },
        { name: 'Robert Half UAE', url: 'https://www.roberthalf.ae/en'}
    ],
    'china': [
        { name: 'Zhaopin', url: 'https://www.zhaopin.com/' },
        { name: '51job', url: 'https://www.51job.com/' },
        { name: 'Liepin', url: 'https://www.liepin.com/'}
    ],
    'india': [
        { name: 'Naukri.com', url: 'https://www.naukri.com/' },
        { name: 'Shine.com', url: 'https://www.shine.com/' },
        { name: 'Monster India', url: 'https://www.foundit.in/'}
    ],
     'united-kingdom': [
        { name: 'Reed', url: 'https://www.reed.co.uk/' },
        { name: 'Hays', url: 'https://www.hays.co.uk/' },
        { name: 'Adecco', url: 'https://www.adecco.co.uk/'}
    ]
}

const languageResources = [
    { name: 'Duolingo', url: 'https://www.duolingo.com', description: 'Fun, bite-sized lessons to learn over 40 languages.' },
    { name: 'Memrise', url: 'https://www.memrise.com', description: 'Learn with real-life language content and flashcards.' },
    { name: 'Loecsen', url: 'https://www.loecsen.com/', description: 'Basic vocabulary and expressions for travelers.' },
];


export default function CountryPage({ params }: { params: { country: string } }) {
  const countryName = formatCountryName(params.country);
  const resources = countryResources[params.country] || [];
  const agencies = employmentAgencies[params.country] || [];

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

           {agencies.length > 0 && (
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-3xl flex items-center gap-2"><Briefcase/> Top Employment Agencies</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {agencies.map((agency) => (
                        <a 
                            href={agency.url} 
                            key={agency.name}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                        >
                            <span className="font-medium">{agency.name}</span>
                            <ExternalLink className="h-5 w-5 text-muted-foreground"/>
                        </a>
                    ))}
                </CardContent>
            </Card>
           )}

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-3xl flex items-center gap-2"><BookOpen/> Free Language Learning</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {languageResources.map((resource) => (
                        <a 
                            href={resource.url} 
                            key={resource.name}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-start justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors gap-4"
                        >
                            <div className="flex flex-col">
                                <p className="font-medium">{resource.name}</p>
                                <p className="text-sm text-muted-foreground">{resource.description}</p>
                            </div>
                            <ExternalLink className="h-5 w-5 text-muted-foreground flex-shrink-0"/>
                        </a>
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

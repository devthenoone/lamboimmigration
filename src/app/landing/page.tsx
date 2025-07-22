import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, GraduationCap, Building, Plane, FileCheck2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const opportunityCards = [
  {
    icon: <Briefcase className="h-10 w-10 text-primary" />,
    title: 'Work Abroad',
    description: 'Discover career opportunities and work visa pathways in top global economies.',
    link: '/explore?category=work',
  },
  {
    icon: <GraduationCap className="h-10 w-10 text-primary" />,
    title: 'Study Overseas',
    description: 'Find the best universities and student visa programs to advance your education.',
    link: '/explore?category=study',
  },
  {
    icon: <Building className="h-10 w-10 text-primary" />,
    title: 'Start a Business',
    description: 'Explore entrepreneur visas and startup ecosystems in innovation-friendly countries.',
    link: '/explore?category=business',
  },
  {
    icon: <Plane className="h-10 w-10 text-primary" />,
    title: 'Travel & Leisure',
    description: 'Plan your next adventure with our comprehensive tourist visa and travel guides.',
    link: '/explore?category=leisure',
  },
];

const howItWorksSteps = [
  {
    step: 1,
    title: 'Explore Destinations',
    description: 'Use our interactive guides to find countries that match your goals.',
    link: '/explore',
  },
  {
    step: 2,
    title: 'Get Personalized Guidance',
    description: 'Our Pathfinder tool creates a custom checklist for your visa application.',
    link: '/pathfinder',
  },
  {
    step: 3,
    title: 'Connect with Experts',
    description: 'Find and book consultations with verified immigration lawyers.',
    link: '/lawyer-locator',
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      <section className="w-full bg-white">
        <div className="container mx-auto grid grid-cols-1 items-center gap-8 px-4 py-20 text-center md:grid-cols-2 md:text-left">
          <div className="space-y-6">
            <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Your Global Migration Journey Starts Here
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              Lambo Global Migration Services is your trusted partner in navigating the complexities of immigration. Explore opportunities, get clear guidance, and connect with experts to achieve your dreams.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
              <Button asChild size="lg" className="font-bold">
                <Link href="/pathfinder">Start Your Journey</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="font-bold">
                <Link href="/explore">Explore Countries</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-80 w-full">
            <Image
              src="https://placehold.co/600x400.png"
              alt="Globe with travel icons"
              data-ai-hint="globe travel"
              layout="fill"
              objectFit="contain"
            />
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-headline text-3xl font-bold md:text-4xl">Explore Your Opportunities</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Whatever your goals, a world of opportunity awaits. Find the path that's right for you.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {opportunityCards.map((card) => (
              <Link href={card.link} key={card.title} className="block">
                <Card className="h-full transform-gpu transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <CardHeader className="items-center">
                    {card.icon}
                    <CardTitle className="font-headline text-2xl">{card.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-muted-foreground">{card.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-headline text-3xl font-bold md:text-4xl">How It Works</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              A streamlined process to make your migration journey seamless.
            </p>
          </div>
          <div className="relative grid grid-cols-1 gap-12 md:grid-cols-3">
             <div className="absolute top-1/2 left-0 hidden h-0.5 w-full -translate-y-1/2 bg-border md:block"></div>
            {howItWorksSteps.map((step) => (
              <Link href={step.link} key={step.step} className="relative z-10 flex flex-col items-center text-center group">
                 <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary bg-background font-bold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  {step.step}
                </div>
                <h3 className="font-headline text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Card className="bg-primary text-primary-foreground shadow-lg">
            <div className="grid grid-cols-1 items-center gap-8 p-8 md:grid-cols-2 md:p-12">
              <div className="space-y-4">
                <FileCheck2 className="h-12 w-12" />
                <h2 className="font-headline text-3xl font-bold">Unsure About Your Documents?</h2>
                <p className="text-lg text-primary-foreground/80">
                  Our AI-powered Document Identifier instantly recognizes your immigration papers and explains their purpose, saving you time and preventing costly mistakes.
                </p>
              </div>
              <div className="flex h-full items-center justify-center">
                <Button asChild size="lg" variant="secondary" className="font-bold text-primary">
                  <Link href="/document-identifier">
                    Identify My Document
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}


import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, FileCheck2, UserCheck, Search, Bot, FilePenLine } from 'lucide-react';
import {Link} from '@/navigation';
import Image from 'next/image';

const services = [
    {
      icon: <UserCheck className="h-10 w-10 text-primary" />,
      title: 'Visa Pathfinder',
      description: 'Answer a few questions to get personalized visa recommendations.',
      link: '/pathfinder',
    },
    {
      icon: <Search className="h-10 w-10 text-primary" />,
      title: 'Case Analyzer',
      description: 'Get an AI-powered analysis of your immigration profile.',
      link: '/case-analyzer',
    },
    {
      icon: <FilePenLine className="h-10 w-10 text-primary" />,
      title: 'Resume Builder',
      description: 'Create a professional resume tailored for global job markets.',
      link: '/resume-builder',
    },
    {
      icon: <Bot className="h-10 w-10 text-primary" />,
      title: 'More AI Tools',
      description: 'Explore all our tools including the Document Identifier and Translator.',
      link: '/services',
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
    title: 'Use AI-Powered Tools',
    description: "Get personalized guidance with our Pathfinder, Case Analyzer, and more.",
    link: '/services',
  },
  {
    step: 3,
    title: 'Connect with Experts',
    description: 'Find and book consultations with verified immigration lawyers.',
    link: '/lawyer-locator',
  },
];

export default function LandingPageContent() {
  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[60vh] flex items-center justify-center text-white">
        <Image
          src="/images/heroimm.png"
          alt="An airplane wing flying over clouds at sunset"
          fill
          className="object-cover brightness-50"
        />
        <div className="relative container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Your Global Migration Journey Starts Here
            </h1>
            <p className="mt-6 text-lg md:text-xl">
              GlobalRoam Migration Services is your trusted partner in navigating the complexities of immigration. Explore opportunities, get clear guidance, and connect with experts to achieve your dreams.
            </p>
          </div>
        </div>
      </section>
      
      <section className="w-full bg-background py-8">
        <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto">
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Button asChild size="lg" className="font-bold uppercase">
                  <Link href="/pathfinder">START YOUR JOURNEY</Link>
                </Button>
                <Button asChild size="lg" variant="secondary" className="font-bold uppercase">
                  <Link href="/explore">EXPLORE COUNTRIES</Link>
                </Button>
              </div>
            </div>
        </div>
      </section>

      <section className="w-full bg-muted py-16 md:py-24">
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
              <div key={step.step} className="relative z-10 flex flex-col items-center text-center">
                 <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary bg-background font-bold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  {step.step}
                </div>
                <h3 className="font-headline text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.description}</p>
                <Button asChild variant="link" className="mt-2">
                    <Link href={step.link as any}>Learn More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-headline text-3xl font-bold md:text-4xl">Our Services</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Leverage our AI-powered tools to get a head start on your application.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Link href={service.link as any} key={service.title} className="block">
                <Card className="h-full transform-gpu text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <CardHeader className="items-center">
                    {service.icon}
                    <CardTitle className="font-headline text-2xl mt-4">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      <section className="w-full py-16 md:py-24 bg-muted">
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
                <Button asChild size="lg" variant="secondary" className="font-bold uppercase">
                  <Link href="/document-identifier">
                    IDENTIFY MY DOCUMENT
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

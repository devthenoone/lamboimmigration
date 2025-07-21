import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, GraduationCap, Building, FileCheck2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Welcome to Lambo Global Migration Services</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Your trusted partner for navigating the complexities of global immigration. Let's start your journey.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <Briefcase className="h-6 w-6 text-primary" />
              Explore Pathways
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">Discover visa options for work, study, and business in various countries.</p>
            <Button asChild>
              <Link href="/explore">
                See Destinations <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <FileCheck2 className="h-6 w-6 text-primary" />
              Visa Pathfinder
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">Get personalized visa recommendations by answering a few simple questions.</p>
            <Button asChild>
              <Link href="/pathfinder">
                Find Your Path <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <GraduationCap className="h-6 w-6 text-primary" />
              Resource Library
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">Access official forms, guides, and important documents for your application.</p>
            <Button asChild>
              <Link href="/resources">
                Browse Resources <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

       <div className="mt-16 text-center">
          <h2 className="font-headline text-3xl font-bold">Connect with Experts</h2>
          <p className="mt-2 text-lg text-muted-foreground">
            Find and book consultations with experienced immigration lawyers.
          </p>
          <Button asChild size="lg" className="mt-6">
            <Link href="/lawyers">Find a Lawyer</Link>
          </Button>
        </div>
    </div>
  );
}

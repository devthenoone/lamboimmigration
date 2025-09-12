import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Globe, ShieldCheck, Handshake } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const teamMembers = [
  {
    name: 'Dr. Amina Okoro',
    role: 'Founder & CEO',
    bio: 'A former immigrant herself, Dr. Okoro founded Lambo Global Migration Services to simplify the complex journey for others.',
    imageUrl: 'https://picsum.photos/150/150',
    aiHint: 'professional woman ceo',
  },
  {
    name: 'Ben Carter',
    role: 'Head of Technology',
    bio: 'Ben leads the development of our innovative tools that empower users with information.',
    imageUrl: 'https://picsum.photos/150/150',
    aiHint: 'man tech developer',
  },
  {
    name: 'Fatima Al-Jamil',
    role: 'Lead Immigration Counsel',
    bio: 'With 15+ years of experience, Fatima ensures our guidance is accurate and trustworthy.',
    imageUrl: 'https://picsum.photos/150/150',
    aiHint: 'woman lawyer professional',
  },
];

const values = [
    {
        icon: <Handshake className="h-10 w-10 text-primary" />,
        title: "Empathy & Trust",
        description: "We understand the journey because we’ve lived it. We are committed to being a trusted partner every step of the way."
    },
    {
        icon: <Globe className="h-10 w-10 text-primary" />,
        title: "Global Inclusivity",
        description: "We celebrate diversity and are dedicated to serving migrants from all corners of the world, with a special focus on African nations."
    },
    {
        icon: <ShieldCheck className="h-10 w-10 text-primary" />,
        title: "Guidance & Clarity",
        description: "We demystify the immigration process, providing clear, accurate, and accessible information to empower your decisions."
    }
]

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      <section className="w-full bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">About Lambo Global Migration Services</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-primary-foreground/80">
            Building bridges of hope for global migrants. We are your trusted partner in navigating the complexities of immigration to build a better future.
          </p>
        </div>
      </section>

      <section className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
             <div className="relative h-96 w-full rounded-lg overflow-hidden">
                <Image
                src="https://picsum.photos/600/400"
                alt="Diverse group of people smiling"
                data-ai-hint="diverse people world"
                fill
                objectFit="cover"
                />
            </div>
            <div>
                 <h2 className="font-headline text-3xl font-bold md:text-4xl">Our Mission</h2>
                <p className="mt-4 text-lg text-muted-foreground">
                Our mission is to empower individuals and families from Africa and around the world to achieve their dreams of living and working abroad. We believe that migration is a powerful force for personal growth and global progress. By providing clear, reliable guidance and innovative tools, we aim to make the immigration process more transparent, accessible, and human.
                </p>
            </div>
          </div>
        </div>
      </section>
      
       <section className="w-full bg-muted py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-headline text-3xl font-bold md:text-4xl">Our Values</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              These principles guide everything we do.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {values.map((value) => (
                <Card key={value.title} className="text-center">
                    <CardHeader className="items-center">
                        {value.icon}
                        <CardTitle className="font-headline text-2xl mt-4">{value.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{value.description}</p>
                    </CardContent>
                </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-headline text-3xl font-bold md:text-4xl">Meet the Team</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              We are a passionate team of builders, dreamers, and former immigrants dedicated to your success.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <Card key={member.name} className="overflow-hidden text-center">
                <div className="bg-primary/10 py-8">
                     <Avatar className="h-32 w-32 mx-auto border-4 border-background shadow-lg">
                        <AvatarImage src={member.imageUrl} alt={member.name} data-ai-hint={member.aiHint}/>
                        <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                </div>
                <CardContent className="p-6">
                  <CardTitle className="font-headline text-xl">{member.name}</CardTitle>
                  <p className="text-sm font-medium text-primary">{member.role}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

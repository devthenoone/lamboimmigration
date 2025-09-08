import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {Link} from '@/navigation';

const countries = [
  {
    name: 'Canada',
    description: 'Known for its welcoming immigration policies and high quality of life.',
    imageUrl: 'https://picsum.photos/600/400',
    aiHint: 'Canada maple leaf'
  },
  {
    name: 'Germany',
    description: 'A powerhouse of Europe with strong economic opportunities and a rich culture.',
    imageUrl: 'https://picsum.photos/600/400',
    aiHint: 'Germany brandenburg gate'
  },
  {
    name: 'Australia',
    description: 'Offers a sunny lifestyle, vibrant cities, and diverse job prospects.',
    imageUrl: 'https://picsum.photos/600/400',
    aiHint: 'Australia sydney opera'
  },
  {
    name: 'United States',
    description: 'A diverse nation with a wide range of opportunities in tech, arts, and business.',
    imageUrl: 'https://picsum.photos/600/400',
    aiHint: 'USA liberty statue'
  },
  {
    name: 'New Zealand',
    description: 'Breathtaking landscapes and a relaxed pace of life await you.',
    imageUrl: 'https://picsum.photos/600/400',
    aiHint: 'New Zealand landscape'
  },
  {
    name: 'Japan',
    description: 'A unique blend of ancient tradition and futuristic technology.',
    imageUrl: 'https://picsum.photos/600/400',
    aiHint: 'Japan fuji mountain'
  },
   {
    name: 'Netherlands',
    description: 'A hub for innovation with a high quality of life and a vibrant international community.',
    imageUrl: 'https://picsum.photos/600/400',
    aiHint: 'Netherlands windmills'
  },
  {
    name: 'United Arab Emirates',
    description: 'A global business hub with a dynamic, tax-free environment and modern infrastructure.',
    imageUrl: 'https://picsum.photos/600/400',
    aiHint: 'UAE dubai skyline'
  },
  {
    name: 'China',
    description: 'A rapidly growing economy with a rich history and diverse opportunities.',
    imageUrl: 'https://picsum.photos/600/400',
    aiHint: 'China great wall'
  },
  {
    name: 'India',
    description: 'A vibrant, fast-growing economy with a diverse culture and a large tech industry.',
    imageUrl: 'https://picsum.photos/600/400',
    aiHint: 'India taj mahal'
  },
];

export default function ExplorePage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Explore Your Destinations</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Discover detailed guides on immigration pathways, opportunities, and life in different countries around the world.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {countries.map((country) => (
          <Card key={country.name} className="overflow-hidden transition-shadow duration-300 hover:shadow-xl">
            <CardHeader className="p-0">
              <div className="relative h-56 w-full">
                <Image
                  src={country.imageUrl}
                  alt={`Symbol of ${country.name}`}
                  data-ai-hint={country.aiHint}
                  width={600}
                  height={400}
                  className="object-cover w-full h-full"
                />
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <CardTitle className="font-headline text-2xl mb-2">{country.name}</CardTitle>
              <p className="text-muted-foreground mb-4">{country.description}</p>
              <Button asChild className="w-full">
                <Link href={`/explore/${country.name.toLowerCase().replace(/\s/g, '-')}`}>Learn More</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

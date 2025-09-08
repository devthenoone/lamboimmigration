import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import {Link} from '@/navigation';

const lawyers = [
  {
    name: 'Eleanor Vance',
    country: 'Canada',
    specialties: ['Express Entry', 'PNP'],
    imageUrl: 'https://placehold.co/100x100.png',
    aiHint: 'professional woman',
    rating: 4.9,
    reviews: 124,
  },
  {
    name: 'Matteo Rossi',
    country: 'Germany',
    specialties: ['Blue Card', 'Family Reunion'],
    imageUrl: 'https://placehold.co/100x100.png',
    aiHint: 'professional man',
    rating: 4.8,
    reviews: 98,
  },
  {
    name: 'Chloe Dubois',
    country: 'USA',
    specialties: ['H-1B Visa', 'Green Card'],
    imageUrl: 'https://placehold.co/100x100.png',
    aiHint: 'smiling woman',
    rating: 5.0,
    reviews: 210,
  },
  {
    name: 'Kenji Tanaka',
    country: 'Japan',
    specialties: ['Work Visa', 'Business Manager'],
    imageUrl: 'https://placehold.co/100x100.png',
    aiHint: 'japanese man',
    rating: 4.7,
    reviews: 75,
  },
  {
    name: 'Sophie Müller',
    country: 'Germany',
    specialties: ['Student Visa', 'Job Seeker'],
    imageUrl: 'https://placehold.co/100x100.png',
    aiHint: 'woman portrait',
    rating: 4.9,
    reviews: 150,
  },
  {
    name: 'James Smith',
    country: 'Australia',
    specialties: ['Skilled Independent', 'Partner Visa'],
    imageUrl: 'https://placehold.co/100x100.png',
    aiHint: 'man outdoors',
    rating: 4.8,
    reviews: 180,
  },
  {
    name: 'Aisha Al-Fahim',
    country: 'United Arab Emirates',
    specialties: ['Investor Visa', 'Global Talent'],
    imageUrl: 'https://placehold.co/100x100.png',
    aiHint: 'woman in scarf',
    rating: 4.9,
    reviews: 195,
  },
  {
    name: 'Raj Patel',
    country: 'India',
    specialties: ['Tech & Startup Visas', 'Global Entry'],
    imageUrl: 'https://placehold.co/100x100.png',
    aiHint: 'indian man',
    rating: 4.8,
    reviews: 160,
  },
  {
    name: 'Li Wei',
    country: 'China',
    specialties: ['Business & Work Permits', 'Family Visas'],
    imageUrl: 'https://placehold.co/100x100.png',
    aiHint: 'chinese woman',
    rating: 4.7,
    reviews: 110,
  },
  {
    name: 'Sven Jansen',
    country: 'Netherlands',
    specialties: ['Highly Skilled Migrant', 'Startup Visa'],
    imageUrl: 'https://placehold.co/100x100.png',
    aiHint: 'dutch man',
    rating: 4.9,
    reviews: 130,
  },
  {
    name: 'Fatima Khan',
    country: 'United Kingdom',
    specialties: ['Global Talent', 'Investor Visa', 'Affordable'],
    imageUrl: 'https://placehold.co/100x100.png',
    aiHint: 'woman professional',
    rating: 5.0,
    reviews: 250,
  },
];

export default function LawyersPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Find an Immigration Expert</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Connect with experienced and verified immigration lawyers and consultants from around the world.
        </p>
      </div>

      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            <Input placeholder="Search by name..." className="md:col-span-2" />
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Filter by country" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="canada">Canada</SelectItem>
                <SelectItem value="germany">Germany</SelectItem>
                <SelectItem value="usa">USA</SelectItem>
                <SelectItem value="japan">Japan</SelectItem>
                <SelectItem value="australia">Australia</SelectItem>
                <SelectItem value="uae">United Arab Emirates</SelectItem>
                <SelectItem value="china">China</SelectItem>
                <SelectItem value="india">India</SelectItem>
                <SelectItem value="netherlands">Netherlands</SelectItem>
                <SelectItem value="uk">United Kingdom</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Filter by practice area" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="express-entry">Express Entry</SelectItem>
                <SelectItem value="h1b">H-1B Visa</SelectItem>
                <SelectItem value="blue-card">Blue Card</SelectItem>
                <SelectItem value="student-visa">Student Visa</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {lawyers.map((lawyer) => (
          <Card key={lawyer.name} className="flex flex-col">
            <CardHeader className="flex flex-row items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src={lawyer.imageUrl} alt={lawyer.name} data-ai-hint={lawyer.aiHint}/>
                <AvatarFallback>{lawyer.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="font-headline text-xl">{lawyer.name}</CardTitle>
                <p className="text-muted-foreground">{lawyer.country}</p>
                <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-amber-400" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  <span>{lawyer.rating} ({lawyer.reviews} reviews)</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="mb-4 font-semibold text-sm">Practice Areas:</p>
              <div className="flex flex-wrap gap-2">
                {lawyer.specialties.map((spec) => (
                  <Badge key={spec} variant="secondary">{spec}</Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Book Consultation</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

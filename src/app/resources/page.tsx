// src/app/resources/page.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Download, ExternalLink } from 'lucide-react';
import FormFinderClient from './form-finder-client';

const resources = [
  {
    name: 'Form I-130, Petition for Alien Relative',
    category: 'USA - Family Visa',
    date: '2023-10-26',
    link: 'https://www.uscis.gov/i-130',
  },
  {
    name: 'DS-160, Online Nonimmigrant Visa Application',
    category: 'USA - General',
    date: '2023-09-15',
    link: 'https://ceac.state.gov/genniv/',
  },
  {
    name: 'Form I-765, Application for Employment Authorization',
    category: 'USA - Work Permit',
    date: '2024-04-01',
    link: 'https://www.uscis.gov/i-765'
  },
   {
    name: 'Form N-400, Application for Naturalization',
    category: 'USA - Citizenship',
    date: '2023-12-12',
    link: 'https://www.uscis.gov/n-400'
  },
  {
    name: 'IMM 5257, Application for Visitor Visa',
    category: 'Canada - Visitor Visa',
    date: '2023-11-01',
    link: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/application-forms-guides/application-temporary-resident-visa-outside-canada.html',
  },
  {
    name: 'IMM 1294, Application for Study Permit',
    category: 'Canada - Study Permit',
    date: '2024-02-28',
    link: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/application-forms-guides/application-study-permit-outside-canada.html'
  },
   {
    name: 'Express Entry Profile Guide',
    category: 'Canada - Skilled Worker',
    date: '2024-01-10',
    link: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/submit-profile.html'
  },
  {
    name: 'Skilled Worker Visa Application (Online)',
    category: 'UK - Skilled Worker',
    date: '2024-03-05',
    link: 'https://www.gov.uk/skilled-worker-visa/apply-from-outside-the-country'
  },
  {
    name: 'Application for National Visa (D Visa)',
    category: 'Germany - Long Stay',
    date: '2023-08-20',
    link: 'https://www.germany-visa.org/national-visa-application-form/',
  },
  {
    name: 'Skilled Independent visa (subclass 189)',
    category: 'Australia - Skilled Worker',
    date: '2023-10-05',
    link: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189',
  },
];

export default function ResourcesPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Resource Library</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Access a comprehensive collection of official forms and guides. Use our AI assistant below to find the exact document you need.
        </p>
      </div>
      
      <div className="mx-auto max-w-3xl mb-12">
        <FormFinderClient />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Browse All Documents</CardTitle>
          <CardDescription>Find and download the documents you need from official sources.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[45%]">Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Last Updated</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {resources.map((resource) => (
                <TableRow key={resource.name}>
                  <TableCell className="font-medium">{resource.name}</TableCell>
                  <TableCell>{resource.category}</TableCell>
                  <TableCell>{resource.date}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" asChild>
                      <a href={resource.link} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4" />
                        <span className="sr-only">Go to official page</span>
                      </a>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

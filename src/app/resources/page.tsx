import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Download } from 'lucide-react';

const resources = [
  {
    name: 'Form I-130, Petition for Alien Relative',
    category: 'USA - Family Visa',
    date: '2023-10-26',
    link: '#',
  },
  {
    name: 'DS-160, Online Nonimmigrant Visa Application',
    category: 'USA - General',
    date: '2023-09-15',
    link: '#',
  },
  {
    name: 'IMM 5257, Application for Visitor Visa',
    category: 'Canada - Visitor Visa',
    date: '2023-11-01',
    link: '#',
  },
  {
    name: 'Application for National Visa',
    category: 'Germany - Long Stay',
    date: '2023-08-20',
    link: '#',
  },
  {
    name: 'Skilled Migrant Category Expression of Interest',
    category: 'New Zealand - Skilled Worker',
    date: '2023-10-05',
    link: '#',
  },
  {
    name: 'Comprehensive Ranking System (CRS) Guide',
    category: 'Canada - Guide',
    date: '2023-07-30',
    link: '#',
  },
];

export default function ResourcesPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Resource Library</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Access a comprehensive collection of official forms, templates, and guides to assist you in your immigration process.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Documents</CardTitle>
          <CardDescription>Find and download the documents you need.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50%]">Name</TableHead>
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
                      <a href={resource.link} download>
                        <Download className="h-4 w-4" />
                        <span className="sr-only">Download</span>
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

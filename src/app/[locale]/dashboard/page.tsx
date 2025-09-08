import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, CalendarClock, Bookmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'next-intl/navigation';

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="font-headline text-4xl font-bold">Client Hub</h1>
        <p className="text-lg text-muted-foreground">Welcome back, User!</p>
      </div>

      <Tabs defaultValue="applications">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="applications">My Applications</TabsTrigger>
          <TabsTrigger value="consultations">Consultations</TabsTrigger>
          <TabsTrigger value="resources">Saved Resources</TabsTrigger>
        </TabsList>

        <TabsContent value="applications">
          <Card>
            <CardHeader>
              <CardTitle>My Applications</CardTitle>
              <CardDescription>Track the status of your visa and immigration applications.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center text-center space-y-4 p-12">
              <FileText className="h-16 w-16 text-muted-foreground/50" />
              <h3 className="font-semibold text-xl">No applications yet</h3>
              <p className="text-muted-foreground">Start your journey with our Pathfinder tool to create your first application.</p>
              <Button asChild>
                <Link href="/pathfinder">Go to Pathfinder</Link>
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="consultations">
          <Card>
            <CardHeader>
              <CardTitle>My Consultations</CardTitle>
              <CardDescription>View your upcoming and past consultations with lawyers.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center text-center space-y-4 p-12">
              <CalendarClock className="h-16 w-16 text-muted-foreground/50" />
              <h3 className="font-semibold text-xl">No consultations scheduled</h3>
              <p className="text-muted-foreground">Find and book an appointment with an immigration expert.</p>
              <Button asChild><Link href="/lawyers">Find a Lawyer</Link></Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="resources">
          <Card>
            <CardHeader>
              <CardTitle>Saved Resources</CardTitle>
              <CardDescription>Access your saved documents, forms, and guides.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center text-center space-y-4 p-12">
              <Bookmark className="h-16 w-16 text-muted-foreground/50" />
              <h3 className="font-semibold text-xl">No saved resources</h3>
              <p className="text-muted-foreground">Browse our library and save items for easy access later.</p>
              <Button asChild><Link href="/resources">Browse Library</Link></Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

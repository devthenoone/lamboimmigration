
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Terms of Service</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Please read these terms carefully.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Agreement to Terms</CardTitle>
        </CardHeader>
        <CardContent>
          <p>By using our services, you agree to be bound by these Terms. If you do not agree to these Terms, do not use the services.</p>
        </CardContent>
      </Card>
    </div>
  );
}

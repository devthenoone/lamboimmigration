
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Privacy Policy</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Your privacy is important to us.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Information We Collect</CardTitle>
        </CardHeader>
        <CardContent>
          <p>We collect information you provide directly to us, such as when you create an account, fill out a form, or communicate with us. This may include your name, email address, and any other information you choose to provide.</p>
        </CardContent>
      </Card>
    </div>
  );
}

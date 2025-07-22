// src/app/lawyer-locator/page.tsx
import LawyerLocatorClient from './lawyer-locator-client';

export default function LawyerLocatorPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">AI Lawyer Locator</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Enter a country to find trusted immigration lawyers and consultants who specialize in helping migrants from around the world.
        </p>
      </div>
      <div className="mx-auto max-w-2xl">
        <LawyerLocatorClient />
      </div>
    </div>
  );
}

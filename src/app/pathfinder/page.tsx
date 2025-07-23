import PathfinderClient from '@/app/[locale]/pathfinder/pathfinder-client';

export default function PathfinderPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Visa &amp; Status Pathfinder</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Answer a few simple questions to get a personalized, step-by-step guide for your immigration journey.
        </p>
      </div>
      <div className="mx-auto max-w-2xl">
        <PathfinderClient />
      </div>
    </div>
  );
}

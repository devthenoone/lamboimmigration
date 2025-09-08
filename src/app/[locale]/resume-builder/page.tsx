import ResumeBuilderClient from '@/app/resume-builder/resume-builder-client';

export default function ResumeBuilderPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">AI Resume Builder</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Create a professional, world-class resume in minutes. Provide your details, and our AI will craft a polished document tailored for global opportunities.
        </p>
      </div>
      <ResumeBuilderClient />
    </div>
  );
}

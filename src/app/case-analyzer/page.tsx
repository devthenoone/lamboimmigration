import CaseAnalyzerClient from '@/app/case-analyzer/case-analyzer-client';

export default function CaseAnalyzerPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">AI Case Analyzer</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Provide a comprehensive overview of your profile. Our AI will analyze your information and generate a detailed summary for your lawyer, highlighting strengths, challenges, and potential immigration pathways.
        </p>
      </div>
      <CaseAnalyzerClient />
    </div>
  );
}

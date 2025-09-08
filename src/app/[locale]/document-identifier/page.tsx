import DocumentIdentifierClient from '@/app/document-identifier/document-identifier-client';

export default function DocumentIdentifierPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">AI Document Identifier</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Upload any immigration document, and our AI will instantly identify its type and purpose, helping you stay organized and informed.
        </p>
      </div>
      <div className="mx-auto max-w-2xl">
        <DocumentIdentifierClient />
      </div>
    </div>
  );
}

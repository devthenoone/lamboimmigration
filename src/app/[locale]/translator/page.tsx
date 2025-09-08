import TranslatorClient from '@/app/translator/translator-client';

export default function TranslatorPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Instant Global Translator</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Translate text instantly to any language. Perfect for understanding documents, emails, and official communications.
        </p>
      </div>
      <div className="mx-auto max-w-2xl">
        <TranslatorClient />
      </div>
    </div>
  );
}

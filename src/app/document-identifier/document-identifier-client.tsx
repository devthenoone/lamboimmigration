'use client';

import { useState } from 'react';
import { identifyUploadedDocument, IdentifyUploadedDocumentOutput } from '@/ai/flows/document-identifier';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Upload, Loader2, FileText, HelpCircle } from 'lucide-react';

export default function DocumentIdentifierClient() {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<IdentifyUploadedDocumentOutput | null>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!file) {
      toast({
        title: 'No file selected',
        description: 'Please select a document to identify.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const documentDataUri = e.target?.result as string;
        try {
          const identificationResult = await identifyUploadedDocument({ documentDataUri });
          setResult(identificationResult);
        } catch (error) {
          console.error('Error identifying document:', error);
          toast({
            title: 'Identification Failed',
            description: 'Could not identify the document. Please try another file.',
            variant: 'destructive',
          });
        } finally {
          setIsLoading(false);
        }
      };
      reader.onerror = () => {
        setIsLoading(false);
        toast({
          title: 'File Read Error',
          description: 'Could not read the selected file.',
          variant: 'destructive',
        });
      };
      reader.readAsDataURL(file);
    } catch (error) {
      setIsLoading(false);
      console.error('File reader setup error:', error);
      toast({
        title: 'An unexpected error occurred',
        description: 'Please try again.',
        variant: 'destructive',
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Your Document</CardTitle>
        <CardDescription>Select a PDF, PNG, or JPG file from your device.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="document-upload">Document File</Label>
            <div className="flex items-center gap-4">
              <Input
                id="document-upload"
                type="file"
                onChange={handleFileChange}
                accept=".pdf,.png,.jpg,.jpeg"
                className="flex-grow"
              />
              <Button type="submit" disabled={isLoading || !file}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Identifying...
                  </>
                ) : (
                  <>
                    <Upload className="mr-2 h-4 w-4" />
                    Identify
                  </>
                )}
              </Button>
            </div>
            {file && <p className="text-sm text-muted-foreground">Selected: {file.name}</p>}
          </div>
        </form>

        {result && (
          <div className="mt-8 rounded-lg border bg-secondary/50 p-6">
            <h3 className="font-headline text-xl font-semibold mb-4">Identification Result</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Document Type</p>
                  <p className="text-muted-foreground">{result.documentType}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <HelpCircle className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Document Purpose</p>
                  <p className="text-muted-foreground">{result.documentPurpose}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

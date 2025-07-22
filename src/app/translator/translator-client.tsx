
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { translateText, TranslateTextOutput } from '@/ai/flows/translator-flow';
import { Loader2, Languages, Repeat } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const translatorSchema = z.object({
  text: z.string().min(1, 'Please enter some text to translate.'),
  sourceLanguage: z.string().min(1, 'Please enter a source language.'),
  targetLanguage: z.string().min(1, 'Please enter a target language.'),
});

export default function TranslatorClient() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<TranslateTextOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof translatorSchema>>({
    resolver: zodResolver(translatorSchema),
    defaultValues: {
      text: '',
      sourceLanguage: 'English',
      targetLanguage: 'Spanish',
    },
  });

  const onSubmit = async (data: z.infer<typeof translatorSchema>) => {
    setIsLoading(true);
    setResult(null);
    try {
      const translationResult = await translateText({ text: data.text, sourceLanguage: data.sourceLanguage, targetLanguage: data.targetLanguage });
      setResult(translationResult);
    } catch (error) {
      console.error('Translation failed', error);
      toast({
        title: 'Translation Failed',
        description: 'Could not translate the text. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSwap = () => {
    const { text, sourceLanguage, targetLanguage } = form.getValues();
    if (result?.translatedText) {
        const originalText = text;
        form.setValue('text', result.translatedText);
        form.setValue('sourceLanguage', targetLanguage);
        form.setValue('targetLanguage', sourceLanguage);
        setResult({ translatedText: originalText });
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Translate Text</CardTitle>
        <CardDescription>Enter the text you want to translate and the target language.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="text"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Text to Translate</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Enter text here..." className="min-h-[150px]" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4">
                <FormField
                control={form.control}
                name="sourceLanguage"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>From</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., English" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                 <div className="flex justify-center">
                    <Button type="button" variant="ghost" size="icon" onClick={handleSwap} className="mt-6">
                        <Repeat className="h-5 w-5" />
                        <span className="sr-only">Swap Languages</span>
                    </Button>
                </div>
                <FormField
                control={form.control}
                name="targetLanguage"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>To</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., Spanish" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Translating...
                </>
              ) : (
                <>
                  <Languages className="mr-2 h-4 w-4" />
                  Translate
                </>
              )}
            </Button>
          </form>
        </Form>

        {result && (
          <div className="mt-8 rounded-lg border bg-secondary/50 p-6">
            <h3 className="font-headline text-xl font-semibold mb-4">Translation Result</h3>
            <div className="space-y-4">
               <Textarea readOnly value={result.translatedText} className="min-h-[150px] bg-background" />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

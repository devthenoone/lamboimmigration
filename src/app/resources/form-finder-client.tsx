'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { findForms, FormFinderOutput } from '@/ai/flows/form-finder-flow';
import { Loader2, Search, FileText, ExternalLink, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const formFinderSchema = z.object({
  query: z.string().min(10, 'Please describe your needs in a bit more detail.'),
});

export default function FormFinderClient() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<FormFinderOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formFinderSchema>>({
    resolver: zodResolver(formFinderSchema),
    defaultValues: {
      query: '',
    },
  });

  const onSubmit = async (data: z.infer<typeof formFinderSchema>) => {
    setIsLoading(true);
    setResult(null);
    try {
      const searchResult = await findForms(data);
      setResult(searchResult);
    } catch (error) {
      console.error('Form search failed', error);
      toast({
        title: 'Search Failed',
        description: 'Could not find forms. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="bg-secondary/20 border-primary/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Sparkles className="text-primary"/> AI Form Finder</CardTitle>
        <CardDescription>Describe what you want to do, and our AI will find the right form for you.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="query"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>What do you need to do?</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., 'I want to bring my spouse to the USA' or 'I need to apply for a Canadian study permit'" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <Search className="mr-2 h-4 w-4" />
                  Find My Form
                </>
              )}
            </Button>
          </form>
        </Form>

        {result && (
            <div className="mt-8 space-y-4">
                {result.recommendations.length > 0 ? (
                    result.recommendations.map((rec, index) => (
                        <Card key={index}>
                            <CardHeader>
                                <CardTitle className="flex items-center justify-between text-xl">
                                    {rec.name}
                                    <Button variant="ghost" size="icon" asChild>
                                        <a href={rec.link} target="_blank" rel="noopener noreferrer">
                                            <ExternalLink className="h-4 w-4" />
                                        </a>
                                    </Button>
                                </CardTitle>
                                <CardDescription>{rec.category}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground font-semibold mb-2">Why you might need this:</p>
                                <p className="text-sm">{rec.reason}</p>
                            </CardContent>
                        </Card>
                    ))
                ) : (
                    <Alert>
                        <AlertTitle>No specific forms found</AlertTitle>
                        <AlertDescription>
                            We couldn't find a specific form matching your request. Try rephrasing your query, or browse the full list of documents below.
                        </AlertDescription>
                    </Alert>
                )}
            </div>
        )}
      </CardContent>
    </Card>
  );
}

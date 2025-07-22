// src/app/lawyer-locator/lawyer-locator-client.tsx
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { findLawyers, LawyerSearchOutput } from '@/ai/flows/lawyer-locator-flow';
import { Loader2, Search, Building } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const lawyerSearchSchema = z.object({
  country: z.string().min(2, 'Please enter a country name.'),
});

export default function LawyerLocatorClient() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<LawyerSearchOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof lawyerSearchSchema>>({
    resolver: zodResolver(lawyerSearchSchema),
    defaultValues: {
      country: '',
    },
  });

  const onSubmit = async (data: z.infer<typeof lawyerSearchSchema>) => {
    setIsLoading(true);
    setResult(null);
    try {
      const searchResult = await findLawyers(data);
      setResult(searchResult);
      if (searchResult.adminNotification) {
        // In a real app, this would trigger a backend notification
        console.log(searchResult.adminNotification);
      }
    } catch (error) {
      console.error('Lawyer search failed', error);
      toast({
        title: 'Search Failed',
        description: 'Could not find lawyers. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Find an Immigration Lawyer</CardTitle>
        <CardDescription>Enter the country where you need legal assistance.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="country"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Country</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Canada" {...field} />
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
                  Find Lawyers
                </>
              )}
            </Button>
          </form>
        </Form>

        {result && (
            <div className="mt-8">
                {result.adminNotification && (
                     <Alert className="mb-6">
                        <AlertTitle>Note</AlertTitle>
                        <AlertDescription>{result.adminNotification}</AlertDescription>
                     </Alert>
                )}
                <Card className="bg-secondary/50">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Building/> Lawyer Recommendations</CardTitle>
                    </CardHeader>
                    <CardContent>
                         <p className="whitespace-pre-wrap">{result.response}</p>
                    </CardContent>
                </Card>
            </div>
        )}
      </CardContent>
    </Card>
  );
}

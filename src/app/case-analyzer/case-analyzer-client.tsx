'use client';

import { useState } from 'react';
import { useForm, FormProvider, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { analyzeCase, CaseAnalysisInput, CaseAnalysisOutput } from '@/ai/flows/case-analyzer-flow';
import { Loader2, PlusCircle, Trash2, User, Briefcase, GraduationCap, History, FileText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const caseAnalysisSchema = z.object({
  personal: z.object({
    fullName: z.string().min(1, "Full name is required."),
    age: z.number().min(1, "Age is required."),
    nationality: z.string().min(1, "Nationality is required."),
    countryOfResidence: z.string().min(1, "Country of residence is required."),
    maritalStatus: z.string().min(1, "Marital status is required."),
  }),
  education: z.array(z.object({
    degree: z.string().min(1, "Degree is required."),
    fieldOfStudy: z.string().min(1, "Field of study is required."),
    institution: z.string().min(1, "Institution is required."),
    graduationYear: z.string().min(4, "Invalid year."),
  })),
  employment: z.array(z.object({
    jobTitle: z.string().min(1, "Job title is required."),
    company: z.string().min(1, "Company name is required."),
    yearsOfExperience: z.number().min(0, "Years of experience is required."),
    jobDescription: z.string().min(1, "Job description is required."),
  })),
  immigrationHistory: z.object({
    previousVisas: z.string().optional(),
    previousApplications: z.string().optional(),
    notes: z.string().optional(),
  })
});


function PersonalInfoStep({ form }: { form: any }) {
  return (
    <div className="space-y-4">
       <FormField
        control={form.control}
        name="personal.fullName"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Full Name</FormLabel>
            <FormControl>
              <Input placeholder="John Doe" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <div className="grid grid-cols-2 gap-4">
        <FormField
            control={form.control}
            name="personal.age"
            render={({ field }) => (
            <FormItem>
                <FormLabel>Age</FormLabel>
                <FormControl>
                <Input type="number" placeholder="30" {...field} onChange={e => field.onChange(parseInt(e.target.value, 10) || 0)} />
                </FormControl>
                <FormMessage />
            </FormItem>
            )}
        />
        <FormField
            control={form.control}
            name="personal.maritalStatus"
            render={({ field }) => (
            <FormItem>
                <FormLabel>Marital Status</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                    <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                    <SelectItem value="single">Single</SelectItem>
                    <SelectItem value="married">Married</SelectItem>
                    <SelectItem value="divorced">Divorced</SelectItem>
                    <SelectItem value="widowed">Widowed</SelectItem>
                </SelectContent>
                </Select>
                <FormMessage />
            </FormItem>
            )}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <FormField
            control={form.control}
            name="personal.nationality"
            render={({ field }) => (
            <FormItem>
                <FormLabel>Nationality</FormLabel>
                <FormControl>
                <Input placeholder="e.g., Canadian" {...field} />
                </FormControl>
                <FormMessage />
            </FormItem>
            )}
        />
        <FormField
            control={form.control}
            name="personal.countryOfResidence"
            render={({ field }) => (
            <FormItem>
                <FormLabel>Country of Residence</FormLabel>
                <FormControl>
                <Input placeholder="e.g., USA" {...field} />
                </FormControl>
                <FormMessage />
            </FormItem>
            )}
        />
      </div>
    </div>
  )
}

function EducationHistoryStep({ form }: { form: any }) {
    const { fields, append, remove } = useFieldArray({
      control: form.control,
      name: "education",
    });
  
    return (
      <div className="space-y-4">
        {fields.map((field, index) => (
          <div key={field.id} className="p-4 border rounded-lg space-y-4 relative">
             <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => remove(index)}>
                <Trash2 className="h-4 w-4" />
            </Button>
            <FormField
              control={form.control}
              name={`education.${index}.degree`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Degree</FormLabel>
                  <FormControl><Input placeholder="e.g., Bachelor of Science" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name={`education.${index}.fieldOfStudy`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Field of Study</FormLabel>
                  <FormControl><Input placeholder="e.g., Computer Science" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
                <FormField
                control={form.control}
                name={`education.${index}.institution`}
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Institution</FormLabel>
                    <FormControl><Input placeholder="e.g., University of Toronto" {...field} /></FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name={`education.${index}.graduationYear`}
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Graduation Year</FormLabel>
                    <FormControl><Input placeholder="e.g., 2020" {...field} /></FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
          </div>
        ))}
        <Button type="button" variant="outline" size="sm" onClick={() => append({ degree: '', fieldOfStudy: '', institution: '', graduationYear: '' })}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Education
        </Button>
      </div>
    );
  }

  function EmploymentHistoryStep({ form }: { form: any }) {
    const { fields, append, remove } = useFieldArray({
      control: form.control,
      name: "employment",
    });
  
    return (
      <div className="space-y-4">
        {fields.map((field, index) => (
          <div key={field.id} className="p-4 border rounded-lg space-y-4 relative">
            <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => remove(index)}>
                <Trash2 className="h-4 w-4" />
            </Button>
             <FormField
              control={form.control}
              name={`employment.${index}.jobTitle`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Job Title</FormLabel>
                  <FormControl><Input placeholder="e.g., Software Engineer" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
                <FormField
                control={form.control}
                name={`employment.${index}.company`}
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Company</FormLabel>
                    <FormControl><Input placeholder="e.g., Google" {...field} /></FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name={`employment.${index}.yearsOfExperience`}
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Years of Experience</FormLabel>
                    <FormControl><Input type="number" placeholder="5" {...field} onChange={e => field.onChange(parseInt(e.target.value, 10) || 0)}/></FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
            <FormField
              control={form.control}
              name={`employment.${index}.jobDescription`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Job Description</FormLabel>
                  <FormControl><Textarea placeholder="Describe your responsibilities..." {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        ))}
        <Button type="button" variant="outline" size="sm" onClick={() => append({ jobTitle: '', company: '', yearsOfExperience: 0, jobDescription: '' })}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Employment
        </Button>
      </div>
    );
  }

  function ImmigrationHistoryStep({ form }: { form: any }) {
    return (
      <div className="space-y-4">
        <FormField
            control={form.control}
            name="immigrationHistory.previousVisas"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Previous Visas Held</FormLabel>
                <FormControl><Textarea placeholder="e.g., F-1 Student Visa, USA (2016-2020)" {...field} /></FormControl>
                <FormDescription>List any visas you have held for any country.</FormDescription>
                <FormMessage />
                </FormItem>
            )}
        />
         <FormField
            control={form.control}
            name="immigrationHistory.previousApplications"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Previous Immigration Applications</FormLabel>
                <FormControl><Textarea placeholder="e.g., Express Entry Application, Canada (2021) - Refused" {...field} /></FormControl>
                <FormDescription>Include details of any refusals or approvals.</FormDescription>
                <FormMessage />
                </FormItem>
            )}
        />
        <FormField
            control={form.control}
            name="immigrationHistory.notes"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Additional Notes</FormLabel>
                <FormControl><Textarea placeholder="Any other relevant information for the lawyer..." {...field} /></FormControl>
                 <FormDescription>Include any details you think might be relevant.</FormDescription>
                <FormMessage />
                </FormItem>
            )}
        />
      </div>
    )
  }

const steps = [
    { id: 'personal', title: 'Personal Information', description: "Let's start with the basics.", icon: <User className="h-6 w-6"/>, component: PersonalInfoStep },
    { id: 'education', title: 'Education History', description: 'Your educational background.', icon: <GraduationCap className="h-6 w-6"/>, component: EducationHistoryStep },
    { id: 'employment', title: 'Employment History', description: 'Your professional experience.', icon: <Briefcase className="h-6 w-6"/>, component: EmploymentHistoryStep },
    { id: 'history', title: 'Immigration History', description: 'Previous applications and visas.', icon: <History className="h-6 w-6"/>, component: ImmigrationHistoryStep },
]

export default function CaseAnalyzerClient() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<CaseAnalysisOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof caseAnalysisSchema>>({
    resolver: zodResolver(caseAnalysisSchema),
    defaultValues: {
      personal: {
        fullName: '',
        age: 0,
        nationality: '',
        countryOfResidence: '',
        maritalStatus: '',
      },
      education: [],
      employment: [],
      immigrationHistory: {
        previousVisas: '',
        previousApplications: '',
        notes: '',
      }
    },
  });

  const handleNext = async () => {
    const stepId = steps[currentStep].id;
    const isValid = await form.trigger(stepId as any);
    if (isValid) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };
  
  const onSubmit = async (data: z.infer<typeof caseAnalysisSchema>) => {
    setIsLoading(true);
    setResult(null);
    try {
        const analysisResult = await analyzeCase(data);
        setResult(analysisResult);
        setCurrentStep(steps.length); // Go to results view
    } catch (error) {
        console.error("Analysis failed", error);
        toast({
            title: 'Analysis Failed',
            description: 'Could not analyze your case. Please try again.',
            variant: 'destructive',
        });
    } finally {
        setIsLoading(false);
    }
  };

  const CurrentStepComponent = steps[currentStep]?.component;

  return (
    <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
        <div className="md:col-span-1">
            <nav className="space-y-1 sticky top-24">
                {steps.map((step, index) => (
                    <button 
                        key={step.id} 
                        onClick={() => setCurrentStep(index)} 
                        disabled={index > currentStep && !result}
                        className={`w-full flex items-start text-left p-3 rounded-md transition-colors ${currentStep === index ? 'bg-secondary' : 'hover:bg-secondary/50'}`}
                    >
                        <div className="mr-4 text-primary">{step.icon}</div>
                        <div>
                            <p className="font-semibold">{step.title}</p>
                            <p className="text-sm text-muted-foreground">{step.description}</p>
                        </div>
                    </button>
                ))}
            </nav>
        </div>
        <div className="md:col-span-3">
            <FormProvider {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
            {currentStep < steps.length && (
                <Card>
                    <CardHeader>
                        <CardTitle>{steps[currentStep].title}</CardTitle>
                        <CardDescription>{steps[currentStep].description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {CurrentStepComponent && <CurrentStepComponent form={form} />}
                    </CardContent>
                    <CardContent className="flex justify-between">
                        {currentStep > 0 && <Button type="button" variant="outline" onClick={handleBack}>Back</Button>}
                        {currentStep < steps.length - 1 && <Button type="button" onClick={handleNext}>Next</Button>}
                        {currentStep === steps.length - 1 && <Button type="submit" disabled={isLoading}>{isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin"/>Analyzing...</> : "Analyze My Case"}</Button>}
                    </CardContent>
                </Card>
            )}
            </form>
            </FormProvider>
            {result && (
                <Card className="mt-8">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><FileText/> AI Case Analysis & Summary</CardTitle>
                    <CardDescription>This summary is designed to provide a lawyer with all necessary information at a glance.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <h3 className="font-semibold text-lg border-b pb-2 mb-2">Summary</h3>
                        <p className="whitespace-pre-wrap text-muted-foreground">{result.summary}</p>
                    </div>
                     <div>
                        <h3 className="font-semibold text-lg border-b pb-2 mb-2">Potential Pathways</h3>
                        <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                            {result.potentialPathways.map((pathway, index) => <li key={index}>{pathway}</li>)}
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg border-b pb-2 mb-2">Key Strengths</h3>
                         <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                            {result.strengths.map((strength, index) => <li key={index}>{strength}</li>)}
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg border-b pb-2 mb-2">Potential Challenges</h3>
                        <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                            {result.challenges.map((challenge, index) => <li key={index}>{challenge}</li>)}
                        </ul>
                    </div>
                     <div>
                        <h3 className="font-semibold text-lg border-b pb-2 mb-2">Recommendations for Lawyer</h3>
                        <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                            {result.recommendations.map((rec, index) => <li key={index}>{rec}</li>)}
                        </ul>
                    </div>
                     <Button onClick={() => window.print()}>Print or Save as PDF</Button>
                </CardContent>
                </Card>
            )}
        </div>

    </div>
  );
}

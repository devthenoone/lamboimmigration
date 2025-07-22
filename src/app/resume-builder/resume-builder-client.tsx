'use client';

import { useState } from 'react';
import { useForm, useFieldArray, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { buildResume, ResumeBuilderOutput } from '@/ai/flows/resume-builder-flow';
import { Loader2, PlusCircle, Trash2, User, Briefcase, GraduationCap, Wrench, FileText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const resumeBuilderSchema = z.object({
    personal: z.object({
        fullName: z.string().min(1, "Full name is required."),
        email: z.string().email("Invalid email address."),
        phoneNumber: z.string().min(1, "Phone number is required."),
        linkedIn: z.string().url("Invalid URL.").optional().or(z.literal('')),
    }),
    experience: z.array(z.object({
        jobTitle: z.string().min(1, "Job title is required."),
        company: z.string().min(1, "Company is required."),
        location: z.string().min(1, "Location is required."),
        startDate: z.string().min(1, "Start date is required."),
        endDate: z.string().min(1, "End date is required."),
        responsibilities: z.string().min(1, "Please list at least one responsibility or achievement."),
    })),
    education: z.array(z.object({
        degree: z.string().min(1, "Degree is required."),
        institution: z.string().min(1, "Institution is required."),
        location: z.string().min(1, "Location is required."),
        graduationDate: z.string().min(1, "Graduation date is required."),
    })),
    skills: z.string().min(1, "Please list at least one skill."),
});

type ResumeFormValues = z.infer<typeof resumeBuilderSchema>;

// Sub-components for each step of the form

function PersonalInfoStep({ form }: { form: any }) {
    return (
        <div className="space-y-4">
            <FormField control={form.control} name="personal.fullName" render={({ field }) => (
                <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="John Doe" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField control={form.control} name="personal.email" render={({ field }) => (
                    <FormItem><FormLabel>Email</FormLabel><FormControl><Input placeholder="john.doe@email.com" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="personal.phoneNumber" render={({ field }) => (
                    <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input placeholder="+1 (555) 123-4567" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
            </div>
            <FormField control={form.control} name="personal.linkedIn" render={({ field }) => (
                <FormItem><FormLabel>LinkedIn Profile URL (Optional)</FormLabel><FormControl><Input placeholder="https://linkedin.com/in/johndoe" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
        </div>
    );
}

function ExperienceStep({ form }: { form: any }) {
    const { fields, append, remove } = useFieldArray({ control: form.control, name: "experience" });
    return (
        <div className="space-y-4">
            {fields.map((field, index) => (
                <div key={field.id} className="p-4 border rounded-lg space-y-4 relative">
                    <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => remove(index)}><Trash2 className="h-4 w-4" /></Button>
                    <FormField control={form.control} name={`experience.${index}.jobTitle`} render={({ field }) => (
                        <FormItem><FormLabel>Job Title</FormLabel><FormControl><Input placeholder="e.g., Senior Software Engineer" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField control={form.control} name={`experience.${index}.company`} render={({ field }) => (
                            <FormItem><FormLabel>Company</FormLabel><FormControl><Input placeholder="e.g., Tech Innovations Inc." {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name={`experience.${index}.location`} render={({ field }) => (
                            <FormItem><FormLabel>Location</FormLabel><FormControl><Input placeholder="e.g., San Francisco, CA" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField control={form.control} name={`experience.${index}.startDate`} render={({ field }) => (
                            <FormItem><FormLabel>Start Date</FormLabel><FormControl><Input placeholder="e.g., May 2020" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name={`experience.${index}.endDate`} render={({ field }) => (
                            <FormItem><FormLabel>End Date</FormLabel><FormControl><Input placeholder="e.g., Present" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                    </div>
                    <FormField control={form.control} name={`experience.${index}.responsibilities`} render={({ field }) => (
                        <FormItem>
                            <FormLabel>Responsibilities & Achievements</FormLabel>
                            <FormControl><Textarea placeholder="Describe your key contributions. Use a new line for each point." {...field} /></FormControl>
                            <FormDescription>Enter each point on a new line. Our AI will format it with action verbs.</FormDescription>
                            <FormMessage />
                        </FormItem>
                    )} />
                </div>
            ))}
            <Button type="button" variant="outline" size="sm" onClick={() => append({ jobTitle: '', company: '', location: '', startDate: '', endDate: '', responsibilities: '' })}>
                <PlusCircle className="mr-2 h-4 w-4" /> Add Experience
            </Button>
        </div>
    );
}

function EducationStep({ form }: { form: any }) {
    const { fields, append, remove } = useFieldArray({ control: form.control, name: "education" });
    return (
        <div className="space-y-4">
            {fields.map((field, index) => (
                <div key={field.id} className="p-4 border rounded-lg space-y-4 relative">
                    <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => remove(index)}><Trash2 className="h-4 w-4" /></Button>
                    <FormField control={form.control} name={`education.${index}.degree`} render={({ field }) => (
                        <FormItem><FormLabel>Degree</FormLabel><FormControl><Input placeholder="e.g., Bachelor of Science in Computer Science" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField control={form.control} name={`education.${index}.institution`} render={({ field }) => (
                            <FormItem><FormLabel>Institution</FormLabel><FormControl><Input placeholder="e.g., University of California, Berkeley" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name={`education.${index}.location`} render={({ field }) => (
                            <FormItem><FormLabel>Location</FormLabel><FormControl><Input placeholder="e.g., Berkeley, CA" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                    </div>
                    <FormField control={form.control} name={`education.${index}.graduationDate`} render={({ field }) => (
                        <FormItem><FormLabel>Graduation Date</FormLabel><FormControl><Input placeholder="e.g., May 2020" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                </div>
            ))}
            <Button type="button" variant="outline" size="sm" onClick={() => append({ degree: '', institution: '', location: '', graduationDate: '' })}>
                <PlusCircle className="mr-2 h-4 w-4" /> Add Education
            </Button>
        </div>
    );
}

function SkillsStep({ form }: { form: any }) {
    return (
        <div className="space-y-4">
             <FormField control={form.control} name="skills" render={({ field }) => (
                <FormItem>
                    <FormLabel>Skills</FormLabel>
                    <FormControl><Textarea placeholder="e.g., JavaScript, React, Node.js, Project Management, Agile Methodologies, English (Fluent), Spanish (Conversational)" {...field} /></FormControl>
                    <FormDescription>Enter skills separated by commas. Our AI will help categorize them.</FormDescription>
                    <FormMessage />
                </FormItem>
            )} />
        </div>
    );
}

const steps = [
    { id: 'personal', title: 'Personal Information', description: "Your contact details.", icon: <User className="h-6 w-6" />, component: PersonalInfoStep },
    { id: 'experience', title: 'Work Experience', description: "Your professional background.", icon: <Briefcase className="h-6 w-6" />, component: ExperienceStep },
    { id: 'education', title: 'Education', description: "Your academic qualifications.", icon: <GraduationCap className="h-6 w-6" />, component: EducationStep },
    { id: 'skills', title: 'Skills', description: "Your talents and expertise.", icon: <Wrench className="h-6 w-6" />, component: SkillsStep },
];

function ResumeResult({ result, personal }: { result: ResumeBuilderOutput, personal: any }) {
    const fullResume = `
${personal.fullName}
${personal.email} | ${personal.phoneNumber}${personal.linkedIn ? ` | ${personal.linkedIn}` : ''}

## Professional Summary
${result.professionalSummary}

## Work Experience
${result.formattedExperience.map(exp => `
**${exp.jobTitle}** | ${exp.company} | ${exp.location} | ${exp.dateRange}
${exp.achievements.map(ach => `- ${ach}`).join('\n')}
`).join('\n')}

## Education
${result.formattedEducation.map(edu => `
**${edu.degree}** | ${edu.institution} | ${edu.location} | ${edu.graduationDate}
`).join('\n')}

## Skills
${result.formattedSkills}
    `;

    return (
        <Card className="mt-8">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><FileText /> Your AI-Generated Resume</CardTitle>
                <CardDescription>Review your generated resume below. You can copy the text or print the page.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="p-6 border rounded-lg bg-background whitespace-pre-wrap font-mono text-sm">
                    <h3 className="font-headline text-xl font-bold mb-2">{personal.fullName}</h3>
                    <p className="text-muted-foreground mb-4">{personal.email} | {personal.phoneNumber}{personal.linkedIn ? ` | ${personal.linkedIn}` : ''}</p>
                    
                    <h4 className="font-headline text-lg font-semibold border-b pb-1 mb-2">Professional Summary</h4>
                    <p className="mb-4">{result.professionalSummary}</p>

                    <h4 className="font-headline text-lg font-semibold border-b pb-1 mb-2">Work Experience</h4>
                    {result.formattedExperience.map((exp, i) => (
                        <div key={i} className="mb-4">
                            <p className="font-bold">{exp.jobTitle}</p>
                            <p className="text-muted-foreground">{exp.company} | {exp.location} | {exp.dateRange}</p>
                            <ul className="list-disc pl-5 mt-1">
                                {exp.achievements.map((ach, j) => <li key={j}>{ach}</li>)}
                            </ul>
                        </div>
                    ))}

                    <h4 className="font-headline text-lg font-semibold border-b pb-1 mb-2">Education</h4>
                     {result.formattedEducation.map((edu, i) => (
                        <div key={i} className="mb-4">
                            <p className="font-bold">{edu.degree}</p>
                            <p className="text-muted-foreground">{edu.institution} | {edu.location} | {edu.graduationDate}</p>
                        </div>
                    ))}

                    <h4 className="font-headline text-lg font-semibold border-b pb-1 mb-2">Skills</h4>
                    <p>{result.formattedSkills}</p>
                </div>
                 <Button onClick={() => window.print()}>Print or Save as PDF</Button>
            </CardContent>
        </Card>
    );
}


export default function ResumeBuilderClient() {
    const [currentStep, setCurrentStep] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<ResumeBuilderOutput | null>(null);
    const { toast } = useToast();

    const form = useForm<ResumeFormValues>({
        resolver: zodResolver(resumeBuilderSchema),
        defaultValues: {
            personal: { fullName: '', email: '', phoneNumber: '', linkedIn: '' },
            experience: [],
            education: [],
            skills: '',
        },
    });

    const handleNext = async () => {
        const stepId = steps[currentStep].id;
        const isValid = await form.trigger(stepId as any);
        if (isValid) {
            setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
        }
    };

    const handleBack = () => setCurrentStep(prev => Math.max(prev - 1, 0));

    const onSubmit = async (data: ResumeFormValues) => {
        setIsLoading(true);
        setResult(null);
        try {
            // Transform form data for the AI flow
            const inputForAI = {
                ...data,
                experience: data.experience.map(exp => ({
                    ...exp,
                    responsibilities: exp.responsibilities.split('\n').filter(line => line.trim() !== '')
                })),
                skills: data.skills.split(',').map(s => s.trim()).filter(s => s !== '')
            };

            const resumeResult = await buildResume(inputForAI);
            setResult(resumeResult);
            setCurrentStep(steps.length); // Go to results view
        } catch (error) {
            console.error("Resume building failed", error);
            toast({
                title: 'Build Failed',
                description: 'Could not build your resume. Please try again.',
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
                                    {currentStep === steps.length - 1 && <Button type="submit" disabled={isLoading}>{isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Building...</> : "Build My Resume"}</Button>}
                                </CardContent>
                            </Card>
                        )}
                    </form>
                </FormProvider>
                {result && <ResumeResult result={result} personal={form.getValues('personal')} />}
            </div>
        </div>
    );
}

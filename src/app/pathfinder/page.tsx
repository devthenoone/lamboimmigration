
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Link from 'next/link';
import { useState } from 'react';

function PathfinderSteps() {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState('');

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <>
            <CardHeader>
              <CardTitle className="font-headline">Step 1: What is your primary goal?</CardTitle>
              <CardDescription>This will help us tailor the questions for you.</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup onValueChange={setGoal} value={goal} className="space-y-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="work" id="work" />
                  <Label htmlFor="work" className="text-base">Work or Career</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="study" id="study" />
                  <Label htmlFor="study" className="text-base">Study or Education</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="business" id="business" />
                  <Label htmlFor="business" className="text-base">Business or Investment</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="leisure" id="leisure" />
                  <Label htmlFor="leisure" className="text-base">Tourism or Family Visit</Label>
                </div>
              </RadioGroup>
            </CardContent>
            <CardFooter>
              <Button onClick={() => setStep(2)} disabled={!goal}>Next Step</Button>
            </CardFooter>
          </>
        );
      case 2:
        return (
          <>
            <CardHeader>
              <CardTitle className="font-headline">Step 2: Tell us about yourself</CardTitle>
              <CardDescription>Your personal details help us find the best options.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="nationality">Country of Citizenship</Label>
                <Input id="nationality" placeholder="e.g., India" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input id="age" type="number" placeholder="e.g., 28" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="education">Highest Level of Education</Label>
                <Select>
                  <SelectTrigger id="education">
                    <SelectValue placeholder="Select your education level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high-school">High School</SelectItem>
                    <SelectItem value="bachelors">Bachelor's Degree</SelectItem>
                    <SelectItem value="masters">Master's Degree</SelectItem>
                    <SelectItem value="phd">PhD or Doctorate</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
              <Button onClick={() => setStep(3)}>Find My Path</Button>
            </CardFooter>
          </>
        );
      case 3:
        return (
          <>
            <CardHeader>
              <CardTitle className="font-headline">Step 3: Your Personalized Recommendations</CardTitle>
              <CardDescription>Based on your profile, here are some potential pathways.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <h3 className="font-bold text-lg text-primary">Pathway: Express Entry - Canada</h3>
                <p className="text-muted-foreground">
                  Your profile shows a strong potential for Canada's Express Entry system. You may be eligible for the Federal Skilled Worker Program.
                </p>
                <Button variant="link" className="p-0" asChild><Link href="/explore/canada">Learn more about Express Entry</Link></Button>
              </div>
              <hr className="my-6" />
              <div className="space-y-4">
                <h3 className="font-bold text-lg text-primary">Pathway: Blue Card - Germany</h3>
                <p className="text-muted-foreground">
                  With your qualifications, you could be eligible for a German Blue Card, a residence permit for highly-skilled workers.
                </p>
                <Button variant="link" className="p-0" asChild><Link href="/explore/germany">Learn more about the EU Blue Card</Link></Button>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" onClick={() => setStep(1)}>Start Over</Button>
            </CardFooter>
          </>
        );
      default:
        return null;
    }
  };
  
  return renderStep();
}

export default function PathfinderPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Visa &amp; Status Pathfinder</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Answer a few simple questions to get a personalized, step-by-step guide for your immigration journey.
        </p>
      </div>
      <div className="mx-auto max-w-2xl">
        <Card className="min-h-[450px]">
          <PathfinderSteps />
        </Card>
      </div>
    </div>
  );
}

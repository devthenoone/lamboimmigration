

'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Link } from 'next-intl/navigation';
import { useState } from 'react';

type FormData = {
  goal: string;
  nationality: string;
  destination: string;
  age: number | null;
  education: string;
};

const recommendations: Record<string, Record<string, { title: string, description: string, link: string }>> = {
    work: {
        canada: { title: "Express Entry - Canada", description: "Your profile shows a strong potential for Canada's Express Entry system. You may be eligible for the Federal Skilled Worker Program.", link: "/explore/canada" },
        germany: { title: "Blue Card - Germany", description: "With your qualifications, you could be eligible for a German Blue Card, a residence permit for highly-skilled workers.", link: "/explore/germany" },
        australia: { title: "Skilled Independent Visa - Australia", description: "You may be eligible for Australia's Skilled Independent visa (subclass 189), which is for points-tested skilled workers.", link: "/explore/australia" },
        usa: { title: "H-1B Visa - USA", description: "For specialty occupations, the H-1B visa is a common pathway for professionals seeking to work in the United States.", link: "/explore/united-states" },
        default: { title: "General Skilled Worker Program", description: "Many countries have points-based systems for skilled workers. We recommend exploring the official immigration website for your chosen country.", link: "/explore" }
    },
    study: {
        canada: { title: "Study Permit - Canada", description: "Canada is a top destination for international students, offering a direct path to post-graduation work permits.", link: "/explore/canada" },
        uk: { title: "Student Visa - UK", description: "The UK offers world-renowned universities and a new Graduate Route for post-study work.", link: "/explore/united-kingdom" },
        usa: { title: "F-1 Student Visa - USA", description: "The F-1 visa is for students enrolling in academic programs at universities or colleges in the United States.", link: "/explore/united-states" },
        default: { title: "International Student Program", description: "Most countries have dedicated visa pathways for international students. Check the official government website for details.", link: "/explore" }
    },
     business: {
        canada: { title: "Start-up Visa Program - Canada", description: "Canada's Start-up Visa Program targets immigrant entrepreneurs with the skills and potential to build businesses in Canada.", link: "/explore/canada" },
        uae: { title: "Investor Visa - UAE", description: "The UAE offers long-term residence visas for investors and entrepreneurs, providing a gateway to its booming market.", link: "/explore/united-arab-emirates" },
        default: { title: "Entrepreneur and Investor Visas", description: "Many countries offer special visas for entrepreneurs and investors. Explore your target country's options.", link: "/explore" }
    },
    leisure: {
        default: { title: "Visitor & Tourist Visas", description: "For tourism or family visits, you'll typically need a visitor visa. These are usually for short stays and don't permit work. Please check the official government website of your destination country for specific requirements.", link: "/explore" }
    }
}

function Step1({ onNext, onGoalChange, goal }: { onNext: () => void; onGoalChange: (value: string) => void; goal: string; }) {
  return (
    <>
      <CardHeader>
        <CardTitle className="font-headline">Step 1: What is your primary goal?</CardTitle>
        <CardDescription>This will help us tailor the questions for you.</CardDescription>
      </CardHeader>
      <CardContent>
        <RadioGroup onValueChange={onGoalChange} value={goal} className="space-y-4">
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
        <Button onClick={onNext} disabled={!goal}>Next Step</Button>
      </CardFooter>
    </>
  );
}

function Step2({ onBack, onNext, formData, setFormData }: { onBack: () => void; onNext: () => void; formData: FormData; setFormData: (data: FormData) => void; }) {
  
  const handleInputChange = (field: keyof FormData, value: string | number) => {
    setFormData({ ...formData, [field]: value });
  };
  
  const handleSelectChange = (field: keyof FormData, value: string) => {
     setFormData({ ...formData, [field]: value });
  }

  const isFormValid = formData.destination && formData.nationality && formData.age && formData.education;

  return (
    <>
      <CardHeader>
        <CardTitle className="font-headline">Step 2: Tell us about yourself</CardTitle>
        <CardDescription>Your personal details help us find the best options.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
         <div className="space-y-2">
            <Label htmlFor="destination">Desired Country of Destination</Label>
            <Select onValueChange={(v) => handleSelectChange('destination', v)} value={formData.destination}>
                <SelectTrigger id="destination">
                    <SelectValue placeholder="Select a country" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="canada">Canada</SelectItem>
                    <SelectItem value="germany">Germany</SelectItem>
                    <SelectItem value="australia">Australia</SelectItem>
                    <SelectItem value="usa">United States</SelectItem>
                    <SelectItem value="uk">United Kingdom</SelectItem>
                    <SelectItem value="uae">United Arab Emirates</SelectItem>
                </SelectContent>
            </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="nationality">Country of Citizenship</Label>
          <Input id="nationality" placeholder="e.g., India" value={formData.nationality} onChange={(e) => handleInputChange('nationality', e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="age">Age</Label>
          <Input id="age" type="number" placeholder="e.g., 28" value={formData.age || ''} onChange={(e) => handleInputChange('age', e.target.value ? parseInt(e.target.value, 10) : null)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="education">Highest Level of Education</Label>
          <Select onValueChange={(v) => handleSelectChange('education', v)} value={formData.education}>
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
        <Button variant="outline" onClick={onBack}>Back</Button>
        <Button onClick={onNext} disabled={!isFormValid}>Find My Path</Button>
      </CardFooter>
    </>
  );
}

function Step3({ onStartOver, formData }: { onStartOver: () => void; formData: FormData }) {
  
  const getRecommendation = () => {
    const goalPaths = recommendations[formData.goal];
    if (!goalPaths) return recommendations.leisure.default; // Default fallback

    if (formData.goal === 'leisure') {
        return goalPaths.default;
    }

    return goalPaths[formData.destination] || goalPaths.default;
  }

  const recommendation = getRecommendation();

  return (
    <>
      <CardHeader>
        <CardTitle className="font-headline">Step 3: Your Personalized Recommendations</CardTitle>
        <CardDescription>Based on your profile, here are some potential pathways.</CardDescription>
      </CardHeader>
      <CardContent>
        {recommendation ? (
            <div className="space-y-4">
              <h3 className="font-bold text-lg text-primary">Pathway: {recommendation.title}</h3>
              <p className="text-muted-foreground">
                {recommendation.description}
              </p>
              <Button variant="link" className="p-0" asChild><Link href={recommendation.link}>Learn more</Link></Button>
            </div>
        ) : (
             <div className="space-y-4">
                <h3 className="font-bold text-lg text-primary">No specific pathway found</h3>
                <p className="text-muted-foreground">
                    We couldn't find a specific pathway based on your selections. We recommend exploring our country guides for more information.
                </p>
                <Button variant="link" className="p-0" asChild><Link href="/explore">Explore Countries</Link></Button>
             </div>
        )}
      </CardContent>
      <CardFooter>
        <Button variant="outline" onClick={onStartOver}>Start Over</Button>
      </CardFooter>
    </>
  );
}

function PathfinderSteps() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    goal: '',
    nationality: '',
    destination: '',
    age: null,
    education: ''
  });

  const handleStartOver = () => {
    setFormData({
        goal: '',
        nationality: '',
        destination: '',
        age: null,
        education: ''
    });
    setStep(1);
  }

  const renderStep = () => {
    switch (step) {
      case 1:
        return <Step1 onNext={() => setStep(2)} onGoalChange={(goal) => setFormData({...formData, goal})} goal={formData.goal} />;
      case 2:
        return <Step2 onBack={() => setStep(1)} onNext={() => setStep(3)} formData={formData} setFormData={setFormData} />;
      case 3:
        return <Step3 onStartOver={handleStartOver} formData={formData} />;
      default:
        return null;
    }
  };
  
  return <Card className="min-h-[450px]">{renderStep()}</Card>;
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
        <PathfinderSteps />
      </div>
    </div>
  );
}

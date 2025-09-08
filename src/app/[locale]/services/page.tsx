import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from 'next-intl/navigation';
import { UserCheck, Search, FileSignature, Languages, FileText, ArrowRight, Briefcase, Users } from "lucide-react";

const services = [
    {
        icon: <UserCheck className="h-8 w-8 text-primary" />,
        title: "Visa Pathfinder",
        description: "Not sure where to start? Answer a few simple questions to get personalized recommendations for visa pathways that match your profile and goals.",
        link: "/pathfinder",
        cta: "Find Your Path"
    },
    {
        icon: <Search className="h-8 w-8 text-primary" />,
        title: "AI Case Analyzer",
        description: "Get a comprehensive analysis of your immigration profile. Our AI generates a detailed summary for lawyers, highlighting strengths and potential challenges.",
        link: "/case-analyzer",
        cta: "Analyze Your Case"
    },
    {
        icon: <FileSignature className="h-8 w-8 text-primary" />,
        title: "AI Resume Builder",
        description: "Craft a professional, internationally-formatted resume in minutes. Our AI helps you create a polished document to impress global employers.",
        link: "/resume-builder",
        cta: "Build Your Resume"
    },
    {
        icon: <FileText className="h-8 w-8 text-primary" />,
        title: "AI Document Identifier",
        description: "Have a document you don't recognize? Upload any immigration paper, and our AI will instantly tell you what it is and what it's for.",
        link: "/document-identifier",
        cta: "Identify a Document"
    },
    {
        icon: <Languages className="h-8 w-8 text-primary" />,
        title: "AI Translator",
        description: "Instantly translate documents, emails, or official communications between languages to ensure you understand every detail of your process.",
        link: "/translator",
        cta: "Translate Text"
    },
    {
        icon: <Users className="h-8 w-8 text-primary" />,
        title: "AI Lawyer Locator",
        description: "Find trusted and verified immigration lawyers in your desired country. Our AI assistant helps you connect with the right expert for your needs.",
        link: "/lawyer-locator",
        cta: "Find a Lawyer"
    }
]

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Our AI-Powered Services</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            Leverage our suite of intelligent tools designed to simplify every step of your immigration journey. From finding the right visa to connecting with experts, we're here to help.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <Card key={service.title} className="flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl">
            <CardHeader className="flex flex-row items-start gap-4">
               {service.icon}
               <div className="flex-grow">
                 <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
               </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription>{service.description}</CardDescription>
            </CardContent>
            <div className="p-6 pt-0">
              <Button asChild className="w-full">
                <Link href={service.link}>
                  {service.cta} <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

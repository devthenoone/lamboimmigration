import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, BookOpen, Video, FileDown, MessageSquare, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "next-intl/navigation";

const citizenshipData = {
    "us-naturalization": {
      country: "United States",
      officialSite: "https://www.uscis.gov/citizenship",
      officialSiteName: "U.S. Citizenship and Immigration Services (USCIS)",
      requirements: [
        "Be a permanent resident (Green Card holder) for at least 5 years (or 3 years if married to a US citizen)",
        "Be physically present in the US for at least 30 months within the last 5 years",
        "Demonstrate good moral character",
        "Pass the English and Civics tests",
        "File Form N-400 and attend a biometrics appointment",
        "Complete a naturalization interview",
        "Take the Oath of Allegiance"
      ],
      resources: {
        videoLessons: "Civics test prep, English interview training, Oath ceremony expectations",
        quizzes: "US history and government practice tests",
        mockInterviews: "Simulated N-400 interviews",
        downloads: "N-400 form, study guide PDFs, checklists"
      }
    },
    "canada-naturalization": {
      country: "Canada",
      officialSite: "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-citizenship.html",
      officialSiteName: "Immigration, Refugees and Citizenship Canada (IRCC)",
      requirements: [
        "Be a permanent resident of Canada",
        "Have lived in Canada for at least 1,095 days in the last 5 years",
        "Have filed income taxes for 3 years within that period",
        "Pass a citizenship test (if 18–54 years old)",
        "Demonstrate language skills in English or French",
        "Submit the application and attend a citizenship ceremony"
      ],
      resources: {
        videoLessons: "Discover Canada study guide, language test prep",
        quizzes: "Canadian history, rights and responsibilities quizzes",
        mockInterviews: "Sample interview and test prep scenarios",
        downloads: "Citizenship application form, study materials"
      }
    }
  };
  
const resourceIcons = {
    videoLessons: <Video className="h-6 w-6 text-primary" />,
    quizzes: <BookOpen className="h-6 w-6 text-primary" />,
    mockInterviews: <MessageSquare className="h-6 w-6 text-primary" />,
    downloads: <FileDown className="h-6 w-6 text-primary" />
}

type CitizenshipDataKey = keyof typeof citizenshipData;


export default function NaturalizationCountryPage({ params }: { params: { slug: string } }) {
    const data = citizenshipData[params.slug as CitizenshipDataKey];

    if (!data) {
        return <div className="container mx-auto px-4 py-12 text-center">Guide not found.</div>
    }

    return (
        <div className="container mx-auto px-4 py-12">
             <div className="mb-12">
                <p className="text-lg font-semibold text-primary">Path to Citizenship</p>
                <h1 className="font-headline text-4xl font-bold md:text-5xl">
                    Become a Citizen of {data.country}
                </h1>
                <div className="mt-4 flex gap-2">
                    <Badge variant="secondary">English Guide</Badge>
                    <Badge variant="outline">Version française (bientôt disponible)</Badge>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-3xl">Eligibility Requirements</CardTitle>
                            <CardDescription>This is a general list of requirements. Your specific case may vary.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {data.requirements.map((req, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-1" />
                                    <p>{req}</p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                             <CardTitle className="font-headline text-3xl">Official Resources</CardTitle>
                            <CardDescription>Always refer to the official government website for the most accurate and up-to-date information.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Button asChild>
                                <a href={data.officialSite} target="_blank" rel="noopener noreferrer">
                                    Visit {data.officialSiteName}
                                    <ExternalLink className="ml-2 h-4 w-4" />
                                </a>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
                <div>
                    <Card className="sticky top-24">
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl">Study & Preparation Hub</CardTitle>
                            <CardDescription>Interactive tools to help you succeed.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                           {Object.entries(data.resources).map(([key, value]) => (
                                <div key={key} className="flex items-start gap-4">
                                    <div className="flex-shrink-0">
                                        {resourceIcons[key as keyof typeof resourceIcons]}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</h4>
                                        <p className="text-sm text-muted-foreground">{value}</p>
                                    </div>
                                </div>
                           ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

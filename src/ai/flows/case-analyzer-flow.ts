'use server';
/**
 * @fileOverview An AI flow for analyzing a user's immigration case profile.
 *
 * - analyzeCase - Analyzes the user's profile and provides a summary for a lawyer.
 * - CaseAnalysisInput - The input type for the analyzeCase function.
 * - CaseAnalysisOutput - The return type for the analyzeCase function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'zod';

const CaseAnalysisInputSchema = z.object({
  personal: z.object({
    fullName: z.string().describe('Full name of the applicant.'),
    age: z.number().describe('Age of the applicant.'),
    nationality: z.string().describe('Nationality of the applicant.'),
    countryOfResidence: z.string().describe('Current country of residence.'),
    maritalStatus: z.string().describe('Marital status of the applicant.'),
  }),
  education: z.array(z.object({
    degree: z.string().describe('Degree obtained.'),
    fieldOfStudy: z.string().describe('Field of study.'),
    institution: z.string().describe('Name of the educational institution.'),
    graduationYear: z.string().describe('Year of graduation.'),
  })).describe("The applicant's educational history."),
  employment: z.array(z.object({
    jobTitle: z.string().describe('Job title.'),
    company: z.string().describe('Company name.'),
    yearsOfExperience: z.number().describe('Years of experience in this role.'),
    jobDescription: z.string().describe('A brief description of responsibilities and achievements in the role.'),
  })).describe("The applicant's employment history."),
  immigrationHistory: z.object({
    previousVisas: z.string().optional().describe('Details of any previous visas held for any country.'),
    previousApplications: z.string().optional().describe('Details of any previous immigration applications, including outcomes like refusal or approval.'),
    notes: z.string().optional().describe('Any other relevant notes or details provided by the applicant.'),
  }),
});

export type CaseAnalysisInput = z.infer<typeof CaseAnalysisInputSchema>;

const CaseAnalysisOutputSchema = z.object({
    summary: z.string().describe("A concise summary of the applicant's profile, written for an immigration lawyer."),
    potentialPathways: z.array(z.string()).describe("A list of potential immigration pathways or visa categories based on the profile."),
    strengths: z.array(z.string()).describe("A list of key strengths in the applicant's profile."),
    challenges: z.array(z.string()).describe("A list of potential challenges or weaknesses in the applicant's profile."),
    recommendations: z.array(z.string()).describe("A list of recommended next steps or areas for the lawyer to investigate further."),
});

export type CaseAnalysisOutput = z.infer<typeof CaseAnalysisOutputSchema>;

export async function analyzeCase(input: CaseAnalysisInput): Promise<CaseAnalysisOutput> {
  return caseAnalyzerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'caseAnalyzerPrompt',
  input: {schema: CaseAnalysisInputSchema},
  output: {schema: CaseAnalysisOutputSchema},
  model: googleAI.model('gemini-1.5-flash-preview'),
  prompt: `You are an expert immigration paralegal. Your task is to analyze the following client profile and prepare a comprehensive summary for an immigration lawyer.

The summary should be structured, clear, and highlight the most critical information for case assessment.

Client Profile:
- Personal Information: {{json personal}}
- Education History: {{json education}}
- Employment History: {{json employment}}
- Immigration History & Notes: {{json immigrationHistory}}

Based on this profile, provide:
1.  A concise summary of the applicant.
2.  A list of potential immigration pathways or visa categories this person might be eligible for in countries like Canada, USA, Germany, Australia, etc.
3.  A bulleted list of the key strengths of the profile.
4.  A bulleted list of potential challenges, red flags, or areas needing more information.
5.  A bulleted list of recommendations for the lawyer (e.g., "Verify work experience with reference letters," "Request ECA for foreign degrees," "Assess language proficiency test scores if available.").`,
});

const caseAnalyzerFlow = ai.defineFlow(
  {
    name: 'caseAnalyzerFlow',
    inputSchema: CaseAnalysisInputSchema,
    outputSchema: CaseAnalysisOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);

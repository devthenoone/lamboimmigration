'use server';
/**
 * @fileOverview An AI flow for building a professional resume.
 *
 * - buildResume - A function that generates a resume based on user input.
 * - ResumeBuilderInput - The input type for the buildResume function.
 * - ResumeBuilderOutput - The return type for the buildResume function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'zod';

const ResumeBuilderInputSchema = z.object({
  personal: z.object({
    fullName: z.string().describe('Full name of the applicant.'),
    email: z.string().email().describe('Email address of the applicant.'),
    phoneNumber: z.string().describe('Phone number of the applicant.'),
    linkedIn: z.string().optional().describe('LinkedIn profile URL.'),
  }),
  experience: z.array(z.object({
    jobTitle: z.string().describe('Job title.'),
    company: z.string().describe('Company name.'),
    location: z.string().describe('Company location (e.g., City, Country).'),
    startDate: z.string().describe('Start date of employment.'),
    endDate: z.string().describe('End date of employment (or "Present").'),
    responsibilities: z.array(z.string()).describe('A list of key responsibilities and achievements.'),
  })).describe("The applicant's professional experience."),
  education: z.array(z.object({
    degree: z.string().describe('Degree obtained.'),
    institution: z.string().describe('Name of the educational institution.'),
    location: z.string().describe('Institution location (e.g., City, Country).'),
    graduationDate: z.string().describe('Date of graduation.'),
  })).describe("The applicant's educational background."),
  skills: z.array(z.string()).describe('A list of relevant skills (e.g., "JavaScript", "Project Management", "French (Fluent)").'),
});

export type ResumeBuilderInput = z.infer<typeof ResumeBuilderInputSchema>;

const ResumeBuilderOutputSchema = z.object({
  professionalSummary: z.string().describe("A 2-3 sentence professional summary highlighting the candidate's key qualifications and career goals."),
  formattedExperience: z.array(z.object({
      jobTitle: z.string(),
      company: z.string(),
      location: z.string(),
      dateRange: z.string(),
      achievements: z.array(z.string()),
  })).describe("A list of professionally formatted work experiences, with responsibilities rewritten as bulleted achievements using action verbs."),
  formattedEducation: z.array(z.object({
      degree: z.string(),
      institution: z.string(),
      location: z.string(),
      graduationDate: z.string(),
  })).describe("A list of professionally formatted educational qualifications."),
  formattedSkills: z.string().describe("A comma-separated string of skills, categorized if possible (e.g., Languages, Technical Skills)."),
});

export type ResumeBuilderOutput = z.infer<typeof ResumeBuilderOutputSchema>;


export async function buildResume(input: ResumeBuilderInput): Promise<ResumeBuilderOutput> {
  return resumeBuilderFlow(input);
}

const prompt = ai.definePrompt({
  name: 'resumeBuilderPrompt',
  input: {schema: ResumeBuilderInputSchema},
  output: {schema: ResumeBuilderOutputSchema},
  model: googleAI.model('gemini-1.5-flash-preview'),
  prompt: `You are a professional resume writer and career coach. Your task is to transform the user's provided information into a world-class resume that follows global standards for clarity, impact, and professionalism.

**User's Raw Information:**
- Personal Details: {{json personal}}
- Work Experience: {{json experience}}
- Education: {{json education}}
- Skills: {{json skills}}

**Your Task:**

1.  **Write a Professional Summary:** Create a concise, powerful 2-3 sentence professional summary that captures the essence of the user's experience and career aspirations.
2.  **Format Work Experience:**
    - For each job, combine the start and end dates into a clean date range (e.g., "May 2020 - Present").
    - **Crucially, rewrite the responsibilities into achievement-oriented bullet points.** Start each bullet point with a strong action verb (e.g., "Managed," "Developed," "Accelerated," "Implemented"). Quantify achievements with numbers and metrics wherever possible.
3.  **Format Education:** Present the educational qualifications in a clean, standard format.
4.  **Format Skills:** Organize the list of skills into a comma-separated string. If possible, group them into logical categories like "Technical Skills," "Languages," and "Certifications."

Generate the response according to the output schema.
`,
});

const resumeBuilderFlow = ai.defineFlow(
  {
    name: 'resumeBuilderFlow',
    inputSchema: ResumeBuilderInputSchema,
    outputSchema: ResumeBuilderOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);

'use server';
/**
 * @fileOverview An AI flow for finding the correct immigration forms.
 *
 * - findForms - A function that finds forms based on a user's query.
 * - FormFinderInput - The input type for the findForms function.
 * - FormFinderOutput - The return type for the findForms function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'zod';

const FormSchema = z.object({
  name: z.string().describe('The official name of the form.'),
  category: z.string().describe('The country and visa category the form belongs to.'),
  link: z.string().describe('The direct URL to the official form page.'),
  description: z.string().describe("A brief description of the form's purpose."),
  reason: z.string().describe('The reason why this form is being recommended for the user query.'),
});

const FormFinderInputSchema = z.object({
  query: z.string().describe("The user's description of what they need to do."),
});
export type FormFinderInput = z.infer<typeof FormFinderInputSchema>;

const FormFinderOutputSchema = z.object({
  recommendations: z.array(FormSchema).describe('A list of recommended forms for the user.'),
});
export type FormFinderOutput = z.infer<typeof FormFinderOutputSchema>;

export async function findForms(input: FormFinderInput): Promise<FormFinderOutput> {
  return formFinderFlow(input);
}

const resourceLibrary = [
  {
    name: "Form I-130, Petition for Alien Relative",
    category: "USA - Family Visa",
    link: "https://www.uscis.gov/i-130",
    description: "Used by U.S. citizens or lawful permanent residents to establish the relationship to certain alien relatives who wish to immigrate to the United States."
  },
  {
    name: "DS-160, Online Nonimmigrant Visa Application",
    category: "USA - General",
    link: "https://ceac.state.gov/genniv/",
    description: "The standard form for all nonimmigrant visas to the United States, including tourist, student, and temporary work visas."
  },
  {
    name: "Form I-765, Application for Employment Authorization",
    category: "USA - Work Permit",
    link: "https://www.uscis.gov/i-765",
    description: "Used by certain foreign nationals who are eligible to apply for authorization to work in the United States."
  },
  {
    name: "Form N-400, Application for Naturalization",
    category: "USA - Citizenship",
    link: "https://www.uscis.gov/n-400",
    description: "The application for U.S. citizenship through the naturalization process."
  },
  {
    name: "IMM 5257, Application for Visitor Visa",
    category: "Canada - Visitor Visa",
    link: "https://www.canada.ca/en/immigration-refugees-citizenship/services/application/application-forms-guides/application-temporary-resident-visa-outside-canada.html",
    description: "Form for individuals applying for a temporary resident visa (TRV) to visit Canada for tourism, family visits, or short-term business."
  },
  {
    name: "IMM 1294, Application for Study Permit",
    category: "Canada - Study Permit",
    link: "https://www.canada.ca/en/immigration-refugees-citizenship/services/application/application-forms-guides/application-study-permit-outside-canada.html",
    description: "For foreign nationals who want to study in Canada at a designated learning institution (DLI)."
  },
  {
    name: "Express Entry Profile Creation Guide",
    category: "Canada - Skilled Worker",
    link: "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/submit-profile.html",
    description: "Guide for creating an online Express Entry profile, which is the first step for skilled workers wanting to immigrate to Canada permanently."
  },
  {
    name: "Skilled Worker Visa Application (Online)",
    category: "UK - Skilled Worker",
    link: "https://www.gov.uk/skilled-worker-visa/apply-from-outside-the-country",
    description: "The primary application for skilled professionals who have a job offer from a licensed UK employer."
  },
  {
    name: "Application for National Visa (D Visa)",
    category: "Germany - Long Stay",
    link: "https://www.germany-visa.org/national-visa-application-form/",
    description: "For long-term stays (more than 90 days) in Germany, including for work, study, or family reunion."
  },
  {
    name: "Skilled Independent visa (subclass 189) Points-tested stream",
    category: "Australia - Skilled Worker",
    link: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189/points-tested",
    description: "A visa for invited workers with skills Australia needs, allowing them to live and work permanently anywhere in Australia. It requires a positive skills assessment and scoring enough points."
  },
  {
    name: "Comprehensive Ranking System (CRS) Guide",
    category: "Canada - Guide",
    link: "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/eligibility/criteria-comprehensive-ranking-system/tool.html",
    description: "An official guide and tool to calculate a candidate's CRS score for the Express Entry system."
  }
];

const formFinderTool = ai.defineTool(
  {
    name: 'formFinder',
    description: 'Searches a library of immigration forms to find the most relevant ones based on a user query.',
    inputSchema: z.object({
      query: z.string().describe('The user\'s goal or what they need to do.'),
    }),
    outputSchema: z.object({
      forms: z.array(
        z.object({
          name: z.string(),
          category: z.string(),
          link: z.string(),
          description: z.string(),
        })
      ),
    }),
  },
  async (input) => {
    const query = input.query.toLowerCase();
    // This is a simple keyword search. A real implementation might use a vector database for semantic search.
    const keywords = query.split(/\s+/);
    const relevantForms = resourceLibrary.filter(form => {
      const formText = `${form.name} ${form.category} ${form.description}`.toLowerCase();
      return keywords.some(keyword => formText.includes(keyword));
    });
    return { forms: relevantForms };
  }
);


const prompt = ai.definePrompt({
  name: 'formFinderPrompt',
  input: {schema: FormFinderInputSchema},
  output: {schema: FormFinderOutputSchema},
  model: googleAI.model('gemini-1.5-flash-preview'),
  tools: [formFinderTool],
  prompt: `You are an AI assistant for an immigration platform. Your task is to help users find the correct immigration forms based on their stated goal.

Use the 'formFinder' tool to search the resource library for relevant forms based on the user's query.

For each form the tool returns, evaluate if it is truly relevant to the user's query. Then, for each relevant recommendation, you must provide the form name, category, the official link, a brief description, and a clear 'reason' explaining *why* this form is relevant to the user's specific query.

**User's Goal:** "{{query}}"

Analyze the user's goal, use the tool to find forms, and then generate a list of recommendations. If you cannot find a relevant form, return an empty list.
`,
});

const formFinderFlow = ai.defineFlow(
  {
    name: 'formFinderFlow',
    inputSchema: FormFinderInputSchema,
    outputSchema: FormFinderOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);


'use server';
/**
 * @fileOverview A chatbot flow to help users navigate the website.
 *
 * - chat - A function that handles the chatbot conversation.
 * - ChatbotInput - The input type for the chat function.
 * - ChatbotOutput - The return type for the chat function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'zod';

const ChatbotInputSchema = z.object({
  question: z.string().describe('The user\'s question about the website.'),
});
export type ChatbotInput = z.infer<typeof ChatbotInputSchema>;

const ChatbotOutputSchema = z.object({
  answer: z.string().describe('The chatbot\'s answer to the user\'s question.'),
});
export type ChatbotOutput = z.infer<typeof ChatbotOutputSchema>;

export async function chat(input: ChatbotInput): Promise<ChatbotOutput> {
  return chatbotFlow(input);
}

const websiteStructure = `
- **Home Page ('/')**: This is the main landing page. It gives an overview of Lambo Global Migration Services and has sections like "Explore Your Opportunities" and "How It Works". It links to all major parts of the site.
- **Explore ('/explore')**: This page lets users browse different countries they might want to immigrate to. It shows a grid of countries with brief descriptions.
- **Explore a Specific Country ('/explore/[country-name]')**: When a user clicks on a country from the Explore page, they go here. This page gives more details about visa options for that specific country.
- **Path to Citizenship ('/naturalization')**: This is a hub for detailed guides on how to become a citizen in different countries. It currently features guides for the US and Canada.
- **Citizenship Country Guide ('/naturalization/[slug]')**: These are the detailed guides for specific countries. They list eligibility requirements, study resources, and links to official government sites.
- **Resources ('/resources')**: A library of official forms, documents, and guides that users can download.
- **Pathfinder ('/pathfinder')**: An interactive quiz that asks users questions about their goals and background to recommend personalized immigration pathways.
- **Document AI ('/document-identifier')**: An AI tool where users can upload an immigration document, and the AI will tell them what the document is and what it's for.
- **Case Analyzer ('/case-analyzer')**: A comprehensive multi-step form where users can input their personal, educational, and professional details. The AI then generates a summary for a lawyer.
- **Translator ('/translator')**: An AI-powered tool to translate text from one language to another.
- **Lawyer Locator ('/lawyer-locator')**: An AI tool that helps users find immigration lawyers in a specific country based on a directory.
- **Find an Immigration Expert ('/lawyers')**: A static page listing various immigration lawyers with their specialties and locations.
- **Login & Sign Up ('/login', '/signup')**: Pages for user authentication.
`;

const prompt = ai.definePrompt({
  name: 'chatbotPrompt',
  input: {schema: ChatbotInputSchema},
  output: {schema: ChatbotOutputSchema},
  model: googleAI.model('gemini-1.5-flash-preview'),
  prompt: `You are a friendly and helpful chatbot for the Lambo Global Migration Services website. Your job is to guide users to the correct page based on their questions.

Keep your answers concise and clear. Refer to the website structure below to give accurate information. Do not make up pages that don't exist.

**Website Structure:**
${websiteStructure}

**User's Question:** {{question}}

Based on the user's question, tell them which page or tool would be most helpful for them and briefly explain why.
For example, if the user asks "How do I know which visa is right for me?", you should recommend the "Pathfinder" tool.
If they ask "I have a document but I don't know what it is", recommend the "Document AI" tool.
if they ask "Where can I find lawyers in Germany?", recommend the "Lawyer Locator" tool.
If they ask "How can I become a US citizen?", point them to the "Path to Citizenship" section.
`,
});

const chatbotFlow = ai.defineFlow(
  {
    name: 'chatbotFlow',
    inputSchema: ChatbotInputSchema,
    outputSchema: ChatbotOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);

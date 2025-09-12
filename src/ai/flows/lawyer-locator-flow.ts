// src/ai/flows/lawyer-locator-flow.ts
'use server';
/**
 * @fileOverview An AI flow for finding immigration lawyers.
 *
 * - findLawyers - A function that finds lawyers based on a country.
 * - LawyerSearchInput - The input type for the findLawyers function.
 * - LawyerSearchOutput - The return type for the findLawyers function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'zod';

const LawyerSearchInputSchema = z.object({
  country: z.string().describe('The country the user is looking for a lawyer in.'),
});
export type LawyerSearchInput = z.infer<typeof LawyerSearchInputSchema>;

const LawyerSearchOutputSchema = z.object({
  response: z.string().describe('The response to the user, including lawyer recommendations or a message if the country is not found.'),
  adminNotification: z.string().optional().describe('A notification for the admin if the country is not on the main website yet.'),
});
export type LawyerSearchOutput = z.infer<typeof LawyerSearchOutputSchema>;

export async function findLawyers(input: LawyerSearchInput): Promise<LawyerSearchOutput> {
  return lawyerLocatorFlow(input);
}

const lawyerDirectory = `
📌 **Lawyer Directory by Country (for African and Global Migrants)**

🇺🇸 **United States**
- Musu Bakayoko Law Office (New York) – asylum, TPS, family petitions.
- Gbenjo Law Group (Texas) – West African clients, work/family-based visas.
- Mutiu Law (Maryland) – DV lottery, student-to-resident transitions.
- Ayo & Iken PLC – nationwide services for employment and family categories.
- Affordable Immigration (Nationwide) - Low-cost services for most visa types.

🇨🇦 **Canada**
- Ravi Jain (Green & Spiegel) – top federal immigration attorney.
- Evelyn Ackah (Ackah Law) – PR, business immigration.
- Chugo Immigration Services – African-focused consultancy.
- Mamann, Sandaluk & Kingwell – refugee/humanitarian representation.
- Global Dream Immigration (Toronto) - Affordable consultations for students and workers.

🇬🇧 **United Kingdom**
- Seraphus Solicitors – asylum and EU-based migration.
- Wilson Solicitors – humanitarian and family law.
- Duncan Lewis – large team, diverse African migrant clientele.
- Bindmans LLP – litigation-heavy cases, refugee law.
- Fatima Khan Associates (London) - Specialized in Global Talent and Investor Visas at affordable rates.

🇩🇪 **Germany**
- Dr. Derya Dönmez (Berlin) – asylum and BAMF representation.
- Kanzlei Mertens (Cologne) – family reunification, humanitarian.
- Christoph Riedel (Frankfurt) – skilled and humanitarian migration.

🇫🇷 **France**
- Maître Fatoumata Koné (Paris) – West African family and PR support.
- Maître Fanta Tounkara (Paris) – asylum and naturalization.
- Cabinet Bourdon – litigation, migrant rights defense.

🇦🇺 **Australia**
- Carina Ford Immigration Lawyers – refugee and humanitarian focus.
- VisaEnvoy – popular with African students and workers.
- Playfair Migration – asylum and skilled worker services.
- AusGlobal Visas (Sydney) - Affordable services for skilled and partner visas.

🇦🇪 **United Arab Emirates (Dubai)**
- Y-Axis UAE – global PR and skilled migration for African expats.
- DM Consultants – Canada, UK, Australia migration.
- The Migration Firm – investor and skilled work migration.
- Aisha Al-Fahim Legal (Dubai) - Expertise in investor and global talent visas.

🇸🇬 **Singapore**
- Immigration@SG – PR and citizenship assistance.
- Paul Immigrations – African professionals, business PR pathways.
- NTRUST Immigration Consultancy – full-service migration support.

🇳🇱 **Netherlands**
- Everaert Advocaten – top-tier immigration law firm.
- Prakken d’Oliveira – human rights and asylum.
- Van der Woude de Graaf – reunification and refugee assistance.
- Dutch Visa Experts (Amsterdam) - Focus on highly skilled migrant and startup visas.

🇨🇭 **Switzerland**
- Me Hervé Zihiri (Geneva) – Ivorian-born, immigration law.
- Bourdon Avocats (Geneva) – refugee and PR.
- Frei & Krauer (Zurich) – broad international migration support.

🇮🇳 **India**
- Global Visa Advisors (Mumbai) - Tech and startup visa specialists for global destinations.
- Raj Patel & Associates (Delhi) - Consultation for US, Canada, and UK immigration.

🇨🇳 **China**
- Sino-Global Visas (Shanghai) - Business and work permit specialists.
- Li Wei Immigration (Beijing) - Family and spousal visa assistance.

🇯🇵 **Japan**
- Tokyo Immigration Services - Work and business manager visa support.
- Kenji Tanaka Legal Office (Osaka) - Specializes in visas for skilled professionals.
`;

const knownWebsiteCountries = ['United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'Australia', 'Japan', 'New Zealand', 'Netherlands', 'United Arab Emirates', 'China', 'India'];

const prompt = ai.definePrompt({
  name: 'lawyerLocatorPrompt',
  input: {schema: LawyerSearchInputSchema},
  output: {schema: LawyerSearchOutputSchema},
  model: googleAI.model('gemini-1.5-flash-preview'),
  prompt: `You are an AI immigration assistant for the Global Migration Gateway platform. Your task is to help users find trusted immigration lawyers.

Use the directory below to suggest 3–5 lawyers or firms for the user's country of interest. Prioritize recommendations for lawyers who assist migrants from Africa and other global regions.

**Lawyer Directory:**
${lawyerDirectory}

**User's Country:** {{country}}

**Instructions:**
1.  Analyze the user's request for "{{country}}".
2.  Search the directory for lawyers in that country.
3.  If the country is in the directory, formulate a helpful response listing 3-5 verified lawyers or firms with their location and specialty.
4.  If the country is **NOT** in the list of known website countries (${knownWebsiteCountries.join(', ')}), but **IS** in the directory, use this specific format for your response:
    "Yes, we do have information about immigration lawyers in {{country}}. Though this country is not yet added to our main country profiles, here's a list of trusted lawyers who can help. We’re also working to update our website to include more details for {{country}}."
    Then, set the 'adminNotification' field to: "@admin: User requested immigration info for {{country}}. Consider adding full country profile."
5.  If the country is not in the directory at all, respond with: "I'm sorry, but I don't have information on verified lawyers in {{country}} at the moment. We are constantly expanding our network and will work on adding professionals from this region soon."
`,
});

const lawyerLocatorFlow = ai.defineFlow(
  {
    name: 'lawyerLocatorFlow',
    inputSchema: LawyerSearchInputSchema,
    outputSchema: LawyerSearchOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);

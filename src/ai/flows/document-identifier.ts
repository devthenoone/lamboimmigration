// src/ai/flows/document-identifier.ts
'use server';
/**
 * @fileOverview A document identification AI agent.
 *
 * - identifyUploadedDocument - A function that handles the document identification process.
 * - IdentifyUploadedDocumentInput - The input type for the identifyUploadedDocument function.
 * - IdentifyUploadedDocumentOutput - The return type for the identifyUploadedDocument function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'zod';

const IdentifyUploadedDocumentInputSchema = z.object({
  documentDataUri: z
    .string()
    .describe(
      "The document to identify, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type IdentifyUploadedDocumentInput = z.infer<typeof IdentifyUploadedDocumentInputSchema>;

const IdentifyUploadedDocumentOutputSchema = z.object({
  documentType: z.string().describe('The type of the document (e.g., visa application, passport, birth certificate).'),
  documentPurpose: z.string().describe('The purpose of the document in the immigration process.'),
});
export type IdentifyUploadedDocumentOutput = z.infer<typeof IdentifyUploadedDocumentOutputSchema>;

export async function identifyUploadedDocument(input: IdentifyUploadedDocumentInput): Promise<IdentifyUploadedDocumentOutput> {
  return identifyUploadedDocumentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'identifyUploadedDocumentPrompt',
  input: {schema: IdentifyUploadedDocumentInputSchema},
  output: {schema: IdentifyUploadedDocumentOutputSchema},
  model: googleAI.model('gemini-1.5-flash-preview'),
  prompt: `You are an expert in immigration documentation.

You will receive a document and must identify what type of document it is, and what it is used for in the immigration process.

Analyze the following document:

{{media url=documentDataUri}}`,
});

const identifyUploadedDocumentFlow = ai.defineFlow(
  {
    name: 'identifyUploadedDocumentFlow',
    inputSchema: IdentifyUploadedDocumentInputSchema,
    outputSchema: IdentifyUploadedDocumentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

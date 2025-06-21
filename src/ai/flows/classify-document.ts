'use server';
/**
 * @fileOverview Classifies documents with a brief description based on their content.
 *
 * - classifyDocument - A function that classifies a document and returns a description.
 * - ClassifyDocumentInput - The input type for the classifyDocument function.
 * - ClassifyDocumentOutput - The return type for the classifyDocument function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClassifyDocumentInputSchema = z.object({
  documentContent: z
    .string()
    .describe('The content of the document to be classified.'),
});
export type ClassifyDocumentInput = z.infer<typeof ClassifyDocumentInputSchema>;

const ClassifyDocumentOutputSchema = z.object({
  subject: z.string().describe('The subject of the document.'),
  description: z.string().describe('A brief description of the document content.'),
});
export type ClassifyDocumentOutput = z.infer<typeof ClassifyDocumentOutputSchema>;

export async function classifyDocument(input: ClassifyDocumentInput): Promise<ClassifyDocumentOutput> {
  return classifyDocumentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'classifyDocumentPrompt',
  input: {schema: ClassifyDocumentInputSchema},
  output: {schema: ClassifyDocumentOutputSchema},
  prompt: `You are an AI assistant helping teachers classify educational documents.
  Given the content of a document, determine the most appropriate subject and provide a brief description of the document's content.

  Document Content: {{{documentContent}}}

  Subject: 
  Description:`, // Ensure the LLM writes Subject and Description based on Zod Schema output
});

const classifyDocumentFlow = ai.defineFlow(
  {
    name: 'classifyDocumentFlow',
    inputSchema: ClassifyDocumentInputSchema,
    outputSchema: ClassifyDocumentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

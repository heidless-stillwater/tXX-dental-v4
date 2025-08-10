'use server';

/**
 * @fileOverview An AI agent that generates dentist tips based on user queries.
 *
 * - generateDentistTips - A function that handles the generation of dentist tips.
 * - GenerateDentistTipsInput - The input type for the generateDentistTips function.
 * - GenerateDentistTipsOutput - The return type for the generateDentistTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDentistTipsInputSchema = z.string().describe('The query about dental care.');
export type GenerateDentistTipsInput = z.infer<typeof GenerateDentistTipsInputSchema>;

const GenerateDentistTipsOutputSchema = z.object({
  tips: z.string().describe('AI-generated tips for the dental query.'),
});
export type GenerateDentistTipsOutput = z.infer<typeof GenerateDentistTipsOutputSchema>;

export async function generateDentistTips(input: GenerateDentistTipsInput): Promise<GenerateDentistTipsOutput> {
  return generateDentistTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDentistTipsPrompt',
  input: {schema: GenerateDentistTipsInputSchema},
  output: {schema: GenerateDentistTipsOutputSchema},
  prompt: `You are a helpful AI that provides tips related to dentistry.

  Generate tips based on the following query:
  {{input}}
  `,
});

const generateDentistTipsFlow = ai.defineFlow(
  {
    name: 'generateDentistTipsFlow',
    inputSchema: GenerateDentistTipsInputSchema,
    outputSchema: GenerateDentistTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

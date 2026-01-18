'use server';

/**
 * @fileOverview A flow to generate empathetic and accessible text explaining problems and pain points related to personal development.
 *
 * - generateProblemSection - A function that generates the problem section text.
 * - ProblemSectionInput - The input type for the generateProblemSection function.
 * - ProblemSectionOutput - The return type for the generateProblemSection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProblemSectionInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
});
export type ProblemSectionInput = z.infer<typeof ProblemSectionInputSchema>;

const ProblemSectionOutputSchema = z.object({
  problemText: z.string().describe('The generated text for the problem section.'),
});
export type ProblemSectionOutput = z.infer<typeof ProblemSectionOutputSchema>;

export async function generateProblemSection(input: ProblemSectionInput): Promise<ProblemSectionOutput> {
  return generateProblemSectionFlow(input);
}

const problemSectionPrompt = ai.definePrompt({
  name: 'problemSectionPrompt',
  input: {schema: ProblemSectionInputSchema},
  output: {schema: ProblemSectionOutputSchema},
  prompt: `You are an empathetic marketing expert. Your task is to generate text for the problem section of a landing page for a personal development product called "{{productName}}".

The text should address common pain points such as lack of discipline, feeling stuck in routine, loss of purpose, and other related concerns.

The tone should be direct, emotional, empathetic, and easily accessible.

Focus on resonating with potential customers by addressing their specific concerns and painting a picture of the struggles they might be facing. 

Do not use generic text or lorem ipsum. Write persuasive and human-sounding copy.

Here's an example of how the output should be structured:

"Are you tired of feeling stuck in the same old routine? Do you struggle with a lack of discipline and a constant feeling of being lost? You're not alone. Many people feel this way, trapped in a cycle of unfulfillment and a lack of purpose."

Now, generate the problem section text:
`,
});

const generateProblemSectionFlow = ai.defineFlow(
  {
    name: 'generateProblemSectionFlow',
    inputSchema: ProblemSectionInputSchema,
    outputSchema: ProblemSectionOutputSchema,
  },
  async input => {
    const {output} = await problemSectionPrompt(input);
    return output!;
  }
);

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
  prompt: `You are an empathetic marketing expert. Your task is to generate a short and simple text (around 2-3 sentences) for the problem section of a landing page for a personal development product called "{{productName}}".

The text should address common pain points such as lack of discipline, feeling stuck in routine, and loss of purpose.

The tone should be direct, emotional, and empathetic.

Example: "Cansado da rotina e da falta de disciplina? Sentindo que a vida passa no automático, sem propósito? Você não está sozinho nessa jornada."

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

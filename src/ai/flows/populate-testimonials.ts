// src/ai/flows/populate-testimonials.ts
'use server';
/**
 * @fileOverview A flow that generates realistic testimonials for the landing page.
 *
 * - populateTestimonials - A function that generates an array of testimonial objects.
 * - Testimonial - The type for a single testimonial object.
 * - PopulateTestimonialsOutput - The return type for the populateTestimonials function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TestimonialSchema = z.object({
  name: z.string().describe('The name of the person giving the testimonial.'),
  text: z.string().describe('The testimonial text.'),
  avatarUrl: z.string().url().describe("A URL for a realistic, non-attributable, stock photo-style avatar image for the person. Use images from i.pinimg.com."),
});

export type Testimonial = z.infer<typeof TestimonialSchema>;

const PopulateTestimonialsOutputSchema = z.array(TestimonialSchema);
export type PopulateTestimonialsOutput = z.infer<typeof PopulateTestimonialsOutputSchema>;

export async function populateTestimonials(): Promise<PopulateTestimonialsOutput> {
  return populateTestimonialsFlow();
}

const prompt = ai.definePrompt({
  name: 'populateTestimonialsPrompt',
  output: {schema: PopulateTestimonialsOutputSchema},
  prompt: `You are a marketing expert tasked with generating realistic testimonials for a personal development product called "O Despertar" (The Awakening).  These testimonials will be used on the product's landing page to build trust and credibility.

  Generate five distinct testimonials from different people. Make sure each testimonial highlights a specific benefit of "O Despertar", such as increased discipline, a sense of purpose, improved confidence, or a more positive mindset. The testimonials should sound authentic and relatable, as if they were written by real people who have experienced positive changes in their lives after using "O Despertar".

  Each testimonial must include the person's name, their short description about the product, and a URL for a realistic avatar image. Use portrait-style images from i.pinimg.com.

  Return the testimonials as a JSON array.
  `, 
});

const populateTestimonialsFlow = ai.defineFlow(
  {
    name: 'populateTestimonialsFlow',
    outputSchema: PopulateTestimonialsOutputSchema,
  },
  async () => {
    const {output} = await prompt();
    return output!;
  }
);

'use server';

/**
 * @fileOverview This file defines a Genkit flow for finding nearby hospitals.
 *
 * - findHospitals - A function that returns a list of hospitals in a given city.
 * - FindHospitalsInput - The input type for the findHospitals function.
 * - FindHospitalsOutput - The return type for the findHospitals function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const FindHospitalsInputSchema = z.object({
  city: z.string().describe('The city to search for hospitals in.'),
});
export type FindHospitalsInput = z.infer<typeof FindHospitalsInputSchema>;

const HospitalSchema = z.object({
  name: z.string().describe('The name of the hospital.'),
  address: z.string().describe('The full address of the hospital.'),
  ambulancePhone: z
    .string()
    .describe("The contact number for the hospital's ambulance service."),
  distance: z
    .string()
    .describe('The approximate distance from the user, e.g., "5 miles".'),
});

const FindHospitalsOutputSchema = z.object({
  hospitals: z
    .array(HospitalSchema)
    .describe('A list of hospitals, sorted by distance.'),
});
export type FindHospitalsOutput = z.infer<typeof FindHospitalsOutputSchema>;

export async function findHospitals(
  input: FindHospitalsInput
): Promise<FindHospitalsOutput> {
  return findHospitalsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'findHospitalsPrompt',
  input: { schema: FindHospitalsInputSchema },
  output: { schema: FindHospitalsOutputSchema },
  prompt: `You are a helpful assistant that finds hospitals. Find up to 20 hospitals near the user in the following city: {{{city}}}. Prioritize government hospitals first in the list.
  
  Provide their name, address, ambulance phone number, and an approximate distance from the user's location within the city.
  
  Sort the hospitals by their distance from the user, from closest to farthest, keeping government hospitals at the top.`,
});

const findHospitalsFlow = ai.defineFlow(
  {
    name: 'findHospitalsFlow',
    inputSchema: FindHospitalsInputSchema,
    outputSchema: FindHospitalsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

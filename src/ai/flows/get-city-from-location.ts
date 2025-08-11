'use server';

/**
 * @fileOverview This file defines a Genkit flow for getting the city from latitude and longitude.
 *
 * - getCityFromLocation - A function that returns the city for a given location.
 * - GetCityFromLocationInput - The input type for the getCityFromLocation function.
 * - GetCityFromLocationOutput - The return type for the getCityFromLocation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GetCityFromLocationInputSchema = z.object({
  latitude: z.number().describe('The latitude of the location.'),
  longitude: z.number().describe('The longitude of the location.'),
});
export type GetCityFromLocationInput = z.infer<
  typeof GetCityFromLocationInputSchema
>;

const GetCityFromLocationOutputSchema = z.object({
  city: z.string().describe('The city name for the given coordinates.'),
});
export type GetCityFromLocationOutput = z.infer<
  typeof GetCityFromLocationOutputSchema
>;

export async function getCityFromLocation(
  input: GetCityFromLocationInput
): Promise<GetCityFromLocationOutput> {
  return getCityFromLocationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getCityFromLocationPrompt',
  input: { schema: GetCityFromLocationInputSchema },
  output: { schema: GetCityFromLocationOutputSchema },
  prompt: `Based on the provided latitude and longitude, identify the city.

Latitude: {{{latitude}}}
Longitude: {{{longitude}}}

Return only the city name.
`,
});

const getCityFromLocationFlow = ai.defineFlow(
  {
    name: 'getCityFromLocationFlow',
    inputSchema: GetCityFromLocationInputSchema,
    outputSchema: GetCityFromLocationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

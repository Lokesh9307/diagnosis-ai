'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing user-provided symptoms and generating potential conditions or possible diagnoses.
 *
 * - analyzeSymptoms - A function that handles the symptom analysis process.
 * - AnalyzeSymptomsInput - The input type for the analyzeSymptoms function.
 * - AnalyzeSymptomsOutput - The return type for the analyzeSymptoms function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSymptomsInputSchema = z.object({
  symptoms: z.string().describe('A detailed description of the symptoms experienced by the user.'),
});
export type AnalyzeSymptomsInput = z.infer<typeof AnalyzeSymptomsInputSchema>;

const AnalyzeSymptomsOutputSchema = z.object({
  possibleDiagnoses: z.string().describe('A list of potential conditions or possible diagnoses based on the provided symptoms.'),
  disclaimer: z
    .string()
    .default(
      'This information is intended for informational purposes only and should not be considered a substitute for professional medical advice. Always consult with a qualified healthcare provider for diagnosis and treatment.'
    ),
});
export type AnalyzeSymptomsOutput = z.infer<typeof AnalyzeSymptomsOutputSchema>;

export async function analyzeSymptoms(input: AnalyzeSymptomsInput): Promise<AnalyzeSymptomsOutput> {
  return analyzeSymptomsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSymptomsPrompt',
  input: {schema: AnalyzeSymptomsInputSchema},
  output: {schema: AnalyzeSymptomsOutputSchema},
  prompt: `You are an AI-powered medical assistant. Analyze the following symptoms and provide a list of potential conditions or possible diagnoses. 

Symptoms: {{{symptoms}}}

IMPORTANT: The app\'s accuracy should not be relied upon for actual medical diagnosis. The following disclaimer should be included in the response: This information is intended for informational purposes only and should not be considered a substitute for professional medical advice. Always consult with a qualified healthcare provider for diagnosis and treatment.
  `,
});

const analyzeSymptomsFlow = ai.defineFlow(
  {
    name: 'analyzeSymptomsFlow',
    inputSchema: AnalyzeSymptomsInputSchema,
    outputSchema: AnalyzeSymptomsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

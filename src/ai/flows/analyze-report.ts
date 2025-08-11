'use server';
/**
 * @fileOverview Analyzes medical reports (e.g., X-rays, blood tests) to identify key findings and potential areas of concern.
 *
 * - analyzeReport - A function that handles the report analysis process.
 * - AnalyzeReportInput - The input type for the analyzeReport function.
 * - AnalyzeReportOutput - The return type for the analyzeReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeReportInputSchema = z.object({
  reportDataUri: z
    .string()
    .describe(
      "A medical report, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  query: z
    .string()
    .describe('Specific questions or concerns about the report.'),
});
export type AnalyzeReportInput = z.infer<typeof AnalyzeReportInputSchema>;

const AnalyzeReportOutputSchema = z.object({
  analysis: z.string().describe('The AI analysis of the medical report.'),
  disclaimer: z
    .string()
    .default(
      'This analysis is for informational purposes only and does not constitute medical advice. Consult with a healthcare professional for diagnosis and treatment.'
    ),
});
export type AnalyzeReportOutput = z.infer<typeof AnalyzeReportOutputSchema>;

export async function analyzeReport(input: AnalyzeReportInput): Promise<AnalyzeReportOutput> {
  return analyzeReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeReportPrompt',
  input: {schema: AnalyzeReportInputSchema},
  output: {schema: AnalyzeReportOutputSchema},
  prompt: `You are an AI assistant specialized in analyzing medical reports.

You will analyze the provided medical report and identify key findings and potential areas of concern, answering user's question about it.

User's question: {{{query}}}

Medical Report: {{media url=reportDataUri}}

Ensure the analysis is clear, concise, and easy to understand. Include a disclaimer stating that the analysis is for informational purposes only and does not constitute medical advice.
`,
});

const analyzeReportFlow = ai.defineFlow(
  {
    name: 'analyzeReportFlow',
    inputSchema: AnalyzeReportInputSchema,
    outputSchema: AnalyzeReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

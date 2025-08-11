'use server';

import {
  analyzeReport,
  type AnalyzeReportOutput,
} from '@/ai/flows/analyze-report';
import {
  analyzeSymptoms,
  type AnalyzeSymptomsOutput,
} from '@/ai/flows/analyze-symptoms';
import {
  findHospitals,
  type FindHospitalsOutput,
} from '@/ai/flows/find-hospitals';
import {
  getCityFromLocation,
  type GetCityFromLocationOutput,
} from '@/ai/flows/get-city-from-location';
import { z } from 'zod';

const symptomsSchema = z.object({
  symptoms: z
    .string()
    .min(10, {
      message: 'Please describe your symptoms in at least 10 characters.',
    }),
});

export async function analyzeSymptomsAction(
  prevState: any,
  formData: FormData
): Promise<{
  data: AnalyzeSymptomsOutput | null;
  error: string | null;
}> {
  const validatedFields = symptomsSchema.safeParse({
    symptoms: formData.get('symptoms'),
  });

  if (!validatedFields.success) {
    return {
      data: null,
      error:
        validatedFields.error.flatten().fieldErrors.symptoms?.[0] ||
        'Invalid input.',
    };
  }

  try {
    const result = await analyzeSymptoms(validatedFields.data);
    return { data: result, error: null };
  } catch (e) {
    console.error(e);
    return {
      data: null,
      error: 'Failed to analyze symptoms. Please try again later.',
    };
  }
}

const reportSchema = z.object({
  reportDataUri: z
    .string()
    .min(1, { message: 'Please upload a report file.' }),
  query: z
    .string()
    .min(5, { message: 'Please enter a query of at least 5 characters.' }),
});

export async function analyzeReportAction(
  prevState: any,
  formData: FormData
): Promise<{
  data: AnalyzeReportOutput | null;
  error: string | null;
}> {
  const validatedFields = reportSchema.safeParse({
    reportDataUri: formData.get('reportDataUri'),
    query: formData.get('query'),
  });

  if (!validatedFields.success) {
    const errors = validatedFields.error.flatten().fieldErrors;
    const errorMessage =
      errors.reportDataUri?.[0] || errors.query?.[0] || 'Invalid input.';
    return {
      data: null,
      error: errorMessage,
    };
  }

  try {
    const result = await analyzeReport(validatedFields.data);
    return { data: result, error: null };
  } catch (e) {
    console.error(e);
    return {
      data: null,
      error: 'Failed to analyze the report. Please try again later.',
    };
  }
}

const locationSchema = z.object({
  latitude: z.number(),
  longitude: z.number(),
});

export async function findHospitalsAction(
  latitude: number,
  longitude: number
): Promise<{
  data: FindHospitalsOutput | null;
  error: string | null;
}> {
  try {
    const { city } = await getCityFromLocation({ latitude, longitude });
    const result = await findHospitals({ city });
    return { data: result, error: null };
  } catch (e) {
    console.error(e);
    return {
      data: null,
      error: 'Failed to find hospitals. Please try again later.',
    };
  }
}

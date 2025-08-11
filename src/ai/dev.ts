import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-report.ts';
import '@/ai/flows/analyze-symptoms.ts';
import '@/ai/flows/find-hospitals.ts';
import '@/ai/flows/get-city-from-location.ts';

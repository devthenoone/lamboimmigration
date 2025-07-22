import { config } from 'dotenv';
config();

import '@/ai/flows/document-identifier.ts';
import '@/ai/flows/case-analyzer-flow.ts';
import '@/ai/flows/translator-flow.ts';
import '@/ai/flows/lawyer-locator-flow.ts';
import '@/ai/flows/chatbot-flow.ts';
import '@/ai/flows/form-finder-flow.ts';
import '@/ai/flows/resume-builder-flow.ts';

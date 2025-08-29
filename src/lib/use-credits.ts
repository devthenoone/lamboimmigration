
'use client';
import { call } from './firebase';
import { v4 as uuidv4 } from 'uuid';

export async function useFeatureCredits(featureKey: string, payload?: any) {
  const opId = `${featureKey}_${uuidv4()}`; // unique per attempt for idempotency
  try {
    const { data }: any = await call('useCredits')({ featureKey, opId, payload });
    return data;
  } catch (e: any) {
    console.error(`Error using credits for ${featureKey}:`, e);
    // You might want to show a toast or a modal to the user here
    // e.g., if (e.message?.includes('Insufficient credits'))
    throw e; // re-throw to be handled by the calling component
  }
}

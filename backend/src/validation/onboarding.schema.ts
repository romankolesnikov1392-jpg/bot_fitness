import { z } from 'zod';
import { GENDERS, LOCATION_PREFS } from '../types/domain.js';

export const onboardingSchema = z.object({
  gender: z.enum(GENDERS),
  height: z.number().int().min(100).max(250),
  locationPref: z.enum(LOCATION_PREFS),
});

export type OnboardingInput = z.infer<typeof onboardingSchema>;

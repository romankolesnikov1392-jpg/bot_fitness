import { apiRequest } from './client';
import type { Gender, LocationPref } from '../modules/onboarding/onboarding.types';

export interface UserDto {
  id: string;
  telegramId: string;
  gender: Gender;
  height: number;
  locationPref: LocationPref;
  currentStreak: number;
  createdAt: string;
}

export interface OnboardingInput {
  gender: Gender;
  height: number;
  locationPref: LocationPref;
}

export function submitOnboarding(rawInitData: string, input: OnboardingInput) {
  return apiRequest<{ user: UserDto }>('/api/onboarding', rawInitData, {
    method: 'POST',
    body: input,
  });
}

export function getMe(rawInitData: string) {
  return apiRequest<{ user: UserDto }>('/api/users/me', rawInitData);
}

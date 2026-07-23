import type { Gender } from './onboarding.types';

export interface OnboardingState {
  step: 0 | 1 | 2;
  gender: Gender | null;
  height: number | null;
}

export const initialOnboardingState: OnboardingState = {
  step: 0,
  gender: null,
  height: null,
};

export type OnboardingAction =
  | { type: 'SELECT_GENDER'; gender: Gender }
  | { type: 'SET_HEIGHT'; height: number }
  | { type: 'BACK' };

export function onboardingReducer(state: OnboardingState, action: OnboardingAction): OnboardingState {
  switch (action.type) {
    case 'SELECT_GENDER':
      return { ...state, gender: action.gender, step: 1 };
    case 'SET_HEIGHT':
      return { ...state, height: action.height, step: 2 };
    case 'BACK':
      return { ...state, step: Math.max(0, state.step - 1) as 0 | 1 | 2 };
    default:
      return state;
  }
}

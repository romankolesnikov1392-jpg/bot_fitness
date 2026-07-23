import { useReducer, useState } from 'react';
import { useRawInitData } from '@tma.js/sdk-react';
import { initialOnboardingState, onboardingReducer } from './onboarding.reducer';
import { GenderStep } from './steps/GenderStep';
import { HeightStep } from './steps/HeightStep';
import { LocationStep } from './steps/LocationStep';
import { ProgressDots } from '../../components/ui/ProgressDots';
import { submitOnboarding, type UserDto } from '../../api/onboarding';
import type { LocationPref } from './onboarding.types';

interface OnboardingFlowProps {
  onComplete: (user: UserDto) => void;
}

const TOTAL_STEPS = 3;

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [state, dispatch] = useReducer(onboardingReducer, initialOnboardingState);
  const rawInitData = useRawInitData();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLocationSelect(locationPref: LocationPref) {
    if (state.gender === null || state.height === null) return;

    if (!rawInitData) {
      // Dev-only fallback so the flow is visually testable outside Telegram (e.g. plain browser preview).
      if (import.meta.env.DEV) {
        console.warn('[dev] No Telegram initData available — skipping API call, using a mock user.');
        onComplete({
          id: 'dev-mock',
          telegramId: '0',
          gender: state.gender,
          height: state.height,
          locationPref,
          currentStreak: 0,
          createdAt: new Date().toISOString(),
        });
      }
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const { user } = await submitOnboarding(rawInitData, {
        gender: state.gender,
        height: state.height,
        locationPref,
      });
      onComplete(user);
    } catch {
      setError('Не удалось сохранить. Попробуй ещё раз.');
      setSubmitting(false);
    }
  }

  return (
    <div className="screen">
      <ProgressDots total={TOTAL_STEPS} current={state.step} />

      {state.step === 0 && <GenderStep onSelect={(gender) => dispatch({ type: 'SELECT_GENDER', gender })} />}

      {state.step === 1 && (
        <HeightStep initialValue={state.height} onSubmit={(height) => dispatch({ type: 'SET_HEIGHT', height })} />
      )}

      {state.step === 2 && <LocationStep onSelect={handleLocationSelect} />}

      {submitting && <p className="screen__subtitle">Сохраняем…</p>}
      {error && <p className="screen__subtitle">{error}</p>}
    </div>
  );
}

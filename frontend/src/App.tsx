import { useEffect, useState } from 'react';
import { useRawInitData } from '@tma.js/sdk-react';
import { OnboardingFlow } from './modules/onboarding/OnboardingFlow';
import { getMe, type UserDto } from './api/onboarding';
import { ApiError } from './api/client';

type AppState =
  | { status: 'loading' }
  | { status: 'onboarding' }
  | { status: 'ready'; user: UserDto }
  | { status: 'error' };

export function App() {
  const rawInitData = useRawInitData();
  const [state, setState] = useState<AppState>({ status: 'loading' });

  useEffect(() => {
    if (!rawInitData) {
      // No Telegram launch params — allow visually reviewing the onboarding flow in a plain browser during dev.
      if (import.meta.env.DEV) setState({ status: 'onboarding' });
      return;
    }

    getMe(rawInitData)
      .then(({ user }) => setState({ status: 'ready', user }))
      .catch((err: unknown) => {
        if (err instanceof ApiError && err.status === 404) {
          setState({ status: 'onboarding' });
        } else {
          setState({ status: 'error' });
        }
      });
  }, [rawInitData]);

  if (state.status === 'loading') {
    return (
      <div className="screen">
        <div className="screen__body">
          <p className="screen__subtitle">Загрузка…</p>
        </div>
      </div>
    );
  }

  if (state.status === 'error') {
    return (
      <div className="screen">
        <div className="screen__body">
          <p className="screen__subtitle">Не удалось загрузить профиль. Открой Zakalka через Telegram.</p>
        </div>
      </div>
    );
  }

  if (state.status === 'onboarding') {
    return <OnboardingFlow onComplete={(user) => setState({ status: 'ready', user })} />;
  }

  return (
    <div className="screen">
      <div className="screen__body">
        <h1 className="screen__title">Погнали 💪</h1>
        <p className="screen__subtitle">Профиль сохранён. Дневник тренировок появится на следующем этапе.</p>
      </div>
    </div>
  );
}

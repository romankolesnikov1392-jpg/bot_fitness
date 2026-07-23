import { useState } from 'react';
import { PrimaryButton } from '../../../components/ui/PrimaryButton';
import styles from './HeightStep.module.css';

interface HeightStepProps {
  initialValue: number | null;
  onSubmit: (height: number) => void;
}

const MIN_HEIGHT = 100;
const MAX_HEIGHT = 250;
const DEFAULT_HEIGHT = 170;

export function HeightStep({ initialValue, onSubmit }: HeightStepProps) {
  const [value, setValue] = useState(initialValue ?? DEFAULT_HEIGHT);

  function clamp(next: number): number {
    return Math.min(MAX_HEIGHT, Math.max(MIN_HEIGHT, next));
  }

  return (
    <div className="screen__body">
      <div>
        <h1 className="screen__title">Твой рост</h1>
        <p className="screen__subtitle">В сантиметрах</p>
      </div>

      <div className={styles.row}>
        <button
          type="button"
          className={styles.stepButton}
          aria-label="Уменьшить"
          onClick={() => setValue((current) => clamp(current - 1))}
        >
          −
        </button>

        <div className={styles.valueBox}>
          <input
            type="number"
            inputMode="numeric"
            className={styles.number}
            value={value}
            min={MIN_HEIGHT}
            max={MAX_HEIGHT}
            onChange={(event) => {
              const parsed = Number(event.target.value);
              if (Number.isFinite(parsed)) setValue(clamp(parsed));
            }}
          />
          <span className={styles.unit}>см</span>
        </div>

        <button
          type="button"
          className={styles.stepButton}
          aria-label="Увеличить"
          onClick={() => setValue((current) => clamp(current + 1))}
        >
          +
        </button>
      </div>

      <PrimaryButton onClick={() => onSubmit(value)}>Продолжить</PrimaryButton>
    </div>
  );
}

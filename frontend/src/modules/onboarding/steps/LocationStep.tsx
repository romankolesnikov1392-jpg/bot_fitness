import { CardButton } from '../../../components/ui/CardButton';
import type { LocationPref } from '../onboarding.types';

interface LocationStepProps {
  onSelect: (locationPref: LocationPref) => void;
}

const OPTIONS: Array<{ value: LocationPref; label: string; icon: string; description: string }> = [
  { value: 'gym', label: 'Зал', icon: '🏋️', description: 'Тренажёры и свободные веса' },
  { value: 'home', label: 'Дом', icon: '🏠', description: 'Минимум инвентаря' },
  { value: 'street', label: 'Улица', icon: '🌳', description: 'Турники и вес тела' },
];

export function LocationStep({ onSelect }: LocationStepProps) {
  return (
    <div className="screen__body">
      <div>
        <h1 className="screen__title">Где тренируешься</h1>
        <p className="screen__subtitle">Подберём упражнения под твоё место</p>
      </div>
      <div className="options">
        {OPTIONS.map((option) => (
          <CardButton
            key={option.value}
            label={option.label}
            icon={option.icon}
            description={option.description}
            onClick={() => onSelect(option.value)}
          />
        ))}
      </div>
    </div>
  );
}

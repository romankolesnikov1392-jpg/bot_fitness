import { CardButton } from '../../../components/ui/CardButton';
import type { Gender } from '../onboarding.types';

interface GenderStepProps {
  onSelect: (gender: Gender) => void;
}

export function GenderStep({ onSelect }: GenderStepProps) {
  return (
    <div className="screen__body">
      <div>
        <h1 className="screen__title">Твой пол</h1>
        <p className="screen__subtitle">Поможет точнее настроить программу тренировок</p>
      </div>
      <div className="options">
        <CardButton label="Мужской" icon="👨" onClick={() => onSelect('male')} />
        <CardButton label="Женский" icon="👩" onClick={() => onSelect('female')} />
      </div>
    </div>
  );
}

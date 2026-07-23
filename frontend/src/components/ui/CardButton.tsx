import styles from './CardButton.module.css';

interface CardButtonProps {
  label: string;
  description?: string;
  icon?: string;
  selected?: boolean;
  onClick: () => void;
}

export function CardButton({ label, description, icon, selected, onClick }: CardButtonProps) {
  return (
    <button
      type="button"
      className={selected ? `${styles.card} ${styles.selected}` : styles.card}
      onClick={onClick}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      <span className={styles.label}>{label}</span>
      {description && <span className={styles.description}>{description}</span>}
    </button>
  );
}

import styles from './ProgressDots.module.css';

interface ProgressDotsProps {
  total: number;
  current: number;
}

export function ProgressDots({ total, current }: ProgressDotsProps) {
  return (
    <div
      className={styles.dots}
      role="progressbar"
      aria-valuenow={current + 1}
      aria-valuemin={1}
      aria-valuemax={total}
    >
      {Array.from({ length: total }, (_, index) => (
        <span key={index} className={index <= current ? `${styles.dot} ${styles.active}` : styles.dot} />
      ))}
    </div>
  );
}

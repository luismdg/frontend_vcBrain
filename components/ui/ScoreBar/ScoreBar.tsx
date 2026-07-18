import styles from "./ScoreBar.module.css";

interface ScoreBarProps {
  score: number;
  max?: number;
  color?: string;
  showValue?: boolean;
}

export default function ScoreBar({ score, max = 100, color, showValue = true }: ScoreBarProps) {
  const pct = Math.max(0, Math.min(100, (score / max) * 100));
  return (
    <span className={styles.wrapper}>
      <span className={styles.track}>
        <span
          className={styles.fill}
          style={{ width: `${pct}%`, background: color ?? "var(--color-accent)" }}
        />
      </span>
      {showValue && <span className={styles.value}>{score}</span>}
    </span>
  );
}

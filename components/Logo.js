import styles from "./Logo.module.css";

export default function Logo({ size = "md" }) {
  return (
    <span className={`${styles.logo} ${styles[size]}`}>
      <svg
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.mark}
        aria-hidden="true"
      >
        <rect x="1" y="1" width="26" height="26" rx="6" stroke="currentColor" strokeWidth="1.4" />
        <path d="M6 14H12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M16 14H22" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="14" cy="14" r="3.4" stroke="var(--color-accent)" strokeWidth="1.6" />
        <path d="M6 9V19" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
        <path d="M22 9V19" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
      </svg>
      <span className={styles.word}>
        Astra<span className={styles.accent}>Vault</span>
      </span>
    </span>
  );
}

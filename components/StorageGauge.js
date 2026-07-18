"use client";

import styles from "./StorageGauge.module.css";

function formatGB(gb) {
  if (gb >= 1000) return `${(gb / 1000).toFixed(2)} TB`;
  return `${gb.toFixed(1)} GB`;
}

export default function StorageGauge({
  usedGB,
  totalGB,
  label = "Storage used",
  ticks = 10,
}) {
  const pct = Math.min(100, (usedGB / totalGB) * 100);
  const isWarn = pct >= 80;

  return (
    <div className={styles.gauge}>
      <div className={styles.readout}>
        <span className={styles.readoutLabel}>{label}</span>
        <span className={`${styles.readoutValue} mono`}>
          {formatGB(usedGB)} <span>/ {formatGB(totalGB)}</span>
        </span>
      </div>
      <div className={styles.track} role="img" aria-label={`${formatGB(usedGB)} of ${formatGB(totalGB)} used, ${pct.toFixed(0)} percent`}>
        <div className={styles.ticks}>
          {Array.from({ length: ticks }).map((_, i) => (
            <div className={styles.tick} key={i} />
          ))}
        </div>
        <div
          className={`${styles.fill} ${isWarn ? styles.warn : ""}`}
          style={{ width: `${pct}%` }}
        />
        <div className={styles.needle} style={{ left: `${pct}%` }} />
      </div>
      <div className={styles.markers}>
        <span className={`${styles.marker} mono`}>0</span>
        <span className={`${styles.marker} mono`}>{pct.toFixed(0)}% allocated</span>
        <span className={`${styles.marker} mono`}>{formatGB(totalGB)}</span>
      </div>
    </div>
  );
}

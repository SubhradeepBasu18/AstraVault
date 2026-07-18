"use client";

import styles from "./Toggle.module.css";

export function Toggle({ on, onChange, label }) {
  return (
    <button
      type="button"
      className={styles.track}
      data-on={on}
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
    >
      <span className={styles.knob} />
    </button>
  );
}

export function ToggleRow({ title, description, on, onChange }) {
  return (
    <div className={styles.row}>
      <div className={styles.rowText}>
        <h4>{title}</h4>
        <p>{description}</p>
      </div>
      <Toggle on={on} onChange={onChange} label={title} />
    </div>
  );
}

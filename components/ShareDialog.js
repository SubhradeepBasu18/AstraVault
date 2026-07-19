"use client";

import { useState } from "react";
import styles from "./ShareDialog.module.css";

const EXPIRY_OPTIONS = [
    { value: "never", label: "Never" },
    { value: "1h", label: "1 hour" },
    { value: "24h", label: "1 day" },
    { value: "7d", label: "7 days" },
    { value: "30d", label: "30 days" },
];

function computeExpiresAt(value) {
    if (value === "never") return null;

    const hoursMap = { "1h": 1, "24h": 24, "7d": 24 * 7, "30d": 24 * 30 };
    const hours = hoursMap[value];
    if (!hours) return null;

    return new Date(Date.now() + hours * 60 * 60 * 1000).toISOString();
}

export default function ShareDialog({ fileName, loading, onCancel, onConfirm }) {
    const [accessibility, setAccessibility] = useState("view");
    const [expiry, setExpiry] = useState("never");
    const [active, setActive] = useState(true);

    const handleConfirm = () => {
        onConfirm({
            accessibility,
            expiresAt: computeExpiresAt(expiry),
            active,
        });
    };

    return (
        <div className={styles.overlay} onClick={onCancel}>
            <div className={styles.box} onClick={(e) => e.stopPropagation()}>
                <div className={styles.header}>
                    <div className={styles.headerInfo}>
                        <h3>Share file</h3>
                        <p className={styles.fileName}>{fileName}</p>
                    </div>
                    <button className={styles.close} onClick={onCancel} aria-label="Close">
                        ×
                    </button>
                </div>

                <div className={styles.content}>
                    <div className={styles.field}>
                        <span className={styles.label}>Accessibility</span>
                        <div className={styles.segmented}>
                            <button
                                type="button"
                                className={styles.segment}
                                data-active={accessibility === "view"}
                                onClick={() => setAccessibility("view")}
                            >
                                Can view
                            </button>
                            <button
                                type="button"
                                className={styles.segment}
                                data-active={accessibility === "download"}
                                onClick={() => setAccessibility("download")}
                            >
                                Can download
                            </button>
                        </div>
                        <p className={styles.hint}>
                            {accessibility === "view"
                                ? "Anyone with the link can preview the file only."
                                : "Anyone with the link can preview and download the file."}
                        </p>
                    </div>

                    <div className={styles.field}>
                        <span className={styles.label}>Link expires</span>
                        <select
                            className={styles.select}
                            value={expiry}
                            onChange={(e) => setExpiry(e.target.value)}
                        >
                            {EXPIRY_OPTIONS.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className={styles.fieldRow}>
                        <div>
                            <span className={styles.label}>Link active</span>
                            <p className={styles.hint}>
                                Turn off to disable the link without deleting it.
                            </p>
                        </div>
                        <button
                            type="button"
                            className={styles.switch}
                            data-on={active}
                            onClick={() => setActive((v) => !v)}
                            aria-pressed={active}
                            aria-label="Toggle link active"
                        >
                            <span className={styles.switchThumb} />
                        </button>
                    </div>
                </div>

                <div className={styles.actions}>
                    <button className={styles.cancelBtn} onClick={onCancel} disabled={loading}>
                        Cancel
                    </button>
                    <button className={styles.confirmBtn} onClick={handleConfirm} disabled={loading}>
                        {loading ? "Creating…" : "Create link"}
                    </button>
                </div>
            </div>
        </div>
    );
}
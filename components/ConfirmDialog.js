"use client";

import styles from "./ConfirmDialog.module.css";
import Button from "./Button";

export default function ConfirmDialog({
    title,
    body,
    confirmLabel = "Confirm",
    tone = "danger", // "danger" | "neutral"
    onConfirm,
    onCancel,
    loading = false
}) {
    return (
        <div className={styles.overlay} onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
            <div className={styles.modal} role="alertdialog" aria-modal="true" aria-labelledby="confirm-title">
                <div className={styles.icon} data-tone={tone}>
                    {tone === "danger" ? (
                        <svg viewBox="0 0 20 20" width="18" height="18" fill="none">
                            <path
                                d="M10 6.5v4M10 13.2h.01M4 4.5h12l-1 12.5a1.5 1.5 0 0 1-1.5 1.4h-7A1.5 1.5 0 0 1 5 17L4 4.5Z"
                                stroke="currentColor"
                                strokeWidth="1.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    ) : (
                        <svg viewBox="0 0 20 20" width="18" height="18" fill="none">
                            <path d="M10 6v4.5M10 13.6h.01" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                            <circle cx="10" cy="10" r="7.3" stroke="currentColor" strokeWidth="1.4" />
                        </svg>
                    )}
                </div>
                <h2 className={styles.title} id="confirm-title">{title}</h2>
                <p className={styles.body}>{body}</p>
                <div className={styles.actions}>
                    <Button variant="ghost" size="sm" onClick={onCancel} disabled={loading}>
                        Cancel
                    </Button>
                    <Button variant={tone === "danger" ? "danger" : "primary"} size="sm" onClick={onConfirm} disabled={loading}>
                        {confirmLabel}
                    </Button>
                </div>
            </div>
        </div>
    );
}

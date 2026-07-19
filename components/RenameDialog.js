"use client";

import { useState } from "react";
import styles from "./RenameDialog.module.css";

export default function RenameDialog({
    fileName,
    loading,
    onCancel,
    onConfirm,
}) {
    const [name, setName] = useState(fileName);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name.trim()) return;

        onConfirm(name.trim());
    };

    return (
        <div className={styles.overlay}>
            <form className={styles.dialog} onSubmit={handleSubmit}>
                <h3>Rename file</h3>

                <p>
                    Change the name of <b>{fileName}</b>
                </p>

                <input
                    autoFocus
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <div className={styles.actions}>
                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Renaming..." : "Rename"}
                    </button>
                </div>
            </form>
        </div>
    );
}
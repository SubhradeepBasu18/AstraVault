"use client";

import styles from "./PreviewModal.module.css";
import Button from "./Button";
import { FileTypeIcon, formatSize } from "./fileIcons";

function Stage({ type }) {
  if (type === "Image" || type === "Design") {
    return (
      <div className={styles.imagePreview}>
        <svg viewBox="0 0 40 40" width="34" height="34" fill="none">
          <rect x="3" y="6" width="34" height="28" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="13" cy="15" r="3" stroke="currentColor" strokeWidth="1.4" />
          <path d="M4 29l9-9 6 6 7-8 10 11" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      </div>
    );
  }

  if (type === "Text" || type === "PDF" || type === "Slides") {
    return (
      <div className={styles.textPreview}>
        <div className={styles.ln} style={{ width: "70%" }} />
        <div className={styles.ln} style={{ width: "94%" }} />
        <div className={styles.ln} style={{ width: "88%" }} />
        <div className={styles.ln} style={{ width: "60%" }} />
        <div className={styles.ln} style={{ width: "40%", marginBottom: 0 }} />
      </div>
    );
  }

  return (
    <div className={styles.stageIcon}>
      <FileTypeIcon type={type} size={26} />
    </div>
  );
}

function MetaItem({ label, children, warn }) {
  return (
    <div className={styles.metaItem}>
      <div className={styles.label}>{label}</div>
      <div className={`${styles.value} mono ${warn ? styles.warn : ""}`}>{children}</div>
    </div>
  );
}

export default function PreviewModal({ file, onClose, onRestore, onDeleteForever }) {
  const soon = file.daysLeft <= 5;

  return (
    <div className={styles.overlay} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="preview-title">
        <div className={styles.head}>
          <div className={styles.headInfo}>
            <FileTypeIcon type={file.type} size={16} />
            <span className={styles.headName} id="preview-title">{file.name}</span>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close preview">
            <svg viewBox="0 0 16 16" fill="none" width="14" height="14">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className={styles.stage}>
          <Stage type={file.type} />
        </div>

        <div className={styles.meta}>
          <MetaItem label="Original folder">{file.folder}</MetaItem>
          <MetaItem label="Size">{formatSize(file.sizeMB)}</MetaItem>
          <MetaItem label="Deleted">{file.deletedAt}</MetaItem>
          <MetaItem label="Permanently deletes in" warn={soon}>
            {file.daysLeft} {file.daysLeft === 1 ? "day" : "days"}
          </MetaItem>
        </div>

        <div className={styles.notice}>
          <svg viewBox="0 0 16 16" width="13" height="13" fill="none">
            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2" />
            <path d="M8 5v3.4M8 10.6h.01" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          Restoring puts this file back exactly where it was — folder and all.
        </div>

        <div className={styles.actions}>
          <Button variant="danger" size="sm" onClick={() => onDeleteForever(file)}>
            Delete forever
          </Button>
          <Button variant="primary" size="sm" onClick={() => onRestore(file)}>
            Restore
          </Button>
        </div>
      </div>
    </div>
  );
}

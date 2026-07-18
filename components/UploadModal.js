"use client";

import { useCallback, useRef, useState } from "react";
import styles from "./UploadModal.module.css";
import Button from "./Button";

const STEPS = [
    { key: "sign", label: "Requesting a signed upload URL" },
    { key: "upload", label: "Uploading directly to storage" },
    { key: "save", label: "Verifying object and saving metadata" },
];

function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`;
    if (bytes < 1024 ** 3) return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
    return `${(bytes / 1024 ** 3).toFixed(2)} GB`;
}

export default function UploadModal({ onClose, onUploaded }) {
    const [file, setFile] = useState(null);
    const [dragging, setDragging] = useState(false);
    const [stepIndex, setStepIndex] = useState(-1); // -1 = picking, 0..2 = running, 3 = done
    const [progress, setProgress] = useState(0);
    const inputRef = useRef(null);

    const startUpload = useCallback(async (f) => {
        try {
            setFile(f);
            setStepIndex(0);
            setProgress(0);
    
            const urlResponse = await fetch("/api/upload-file", {
                method: "POST",
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify({
                    filename: f.name,
                    type: f.type,
                    // folderId: 
                })
            });
            
            
            if(!urlResponse.ok){
                throw new Error("Failed to get upload URL")
            }
            
            const responseData = await urlResponse.json();
            const {url, key} = responseData.data;
    
            //STEP 2: Upload to S3
            setStepIndex(1);
    
            await fetch(url, {
                method: "PUT",
                headers:{
                    "Content-Type": f.type
                },
                body:f
            })
            
            setProgress(100);
    
            // STEP 3: Save metadata
            setStepIndex(2);
    
            const saveResponse = await fetch("/api/files", {
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
    
                    filename:f.name,
    
                    // size:f.size,
    
                    mimeType:f.type,
    
                    key:key
    
                })
            });
    
    
            if(!saveResponse.ok){
                throw new Error("Failed saving metadata");
            }
    
    
            setStepIndex(3);
        } catch (error) {
            console.log("Error: ", error);
            throw error;            
        }


    }, []);

    const handlePick = (e) => {
        const f = e.target.files?.[0];
        if (f) startUpload(f);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDragging(false);
        const f = e.dataTransfer.files?.[0];
        if (f) startUpload(f);
    };

    const handleDone = () => {
        onUploaded?.({
            name: file.name,
            size: file.size,
            type: file.type || "application/octet-stream",
        });
    };

    return (
        <div className={styles.overlay} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
            <div className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="upload-title">
                <div className={styles.modalHead}>
                    <h2 className={styles.modalTitle} id="upload-title">
                        Upload a file
                    </h2>
                    <button className={styles.closeBtn} onClick={onClose} aria-label="Close upload dialog">
                        <svg viewBox="0 0 16 16" fill="none" width="14" height="14">
                            <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                        </svg>
                    </button>
                </div>

                {stepIndex === -1 && (
                    <div
                        className={styles.dropzone}
                        data-drag={dragging}
                        onClick={() => inputRef.current?.click()}
                        onDragOver={(e) => {
                            e.preventDefault();
                            setDragging(true);
                        }}
                        onDragLeave={() => setDragging(false)}
                        onDrop={handleDrop}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
                    >
                        <svg className={styles.dropzoneIcon} viewBox="0 0 24 24" fill="none">
                            <path
                                d="M12 15V4M12 4L7.5 8.5M12 4l4.5 4.5"
                                stroke="currentColor"
                                strokeWidth="1.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"
                                stroke="currentColor"
                                strokeWidth="1.4"
                                strokeLinecap="round"
                            />
                        </svg>
                        <div className={styles.dropzoneText}>
                            <b>Choose a file</b> or drag it here — up to your remaining quota
                        </div>
                        <input
                            ref={inputRef}
                            type="file"
                            className={styles.fileInput}
                            onChange={handlePick}
                        />
                    </div>
                )}

                {stepIndex >= 0 && stepIndex < 3 && file && (
                    <div className={styles.stage}>
                        <div className={styles.fileRow}>
                            <div className={styles.fileRowIcon}>
                                <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
                                    <path
                                        d="M4 2h5l3 3v9H4V2Z"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>
                            <div className={styles.fileRowInfo}>
                                <div className={styles.fileRowName}>{file.name}</div>
                                <div className={`${styles.fileRowMeta} mono`}>{formatBytes(file.size)}</div>
                            </div>
                        </div>

                        <div className={styles.progressTrack}>
                            <div className={styles.progressFill} style={{ width: `${progress}%` }} />
                        </div>

                        <div className={styles.stepList}>
                            {STEPS.map((s, i) => (
                                <div
                                    key={s.key}
                                    className={styles.step}
                                    data-state={i < stepIndex ? "done" : i === stepIndex ? "active" : "pending"}
                                >
                                    <span className={styles.stepDot}>
                                        {i < stepIndex && (
                                            <svg viewBox="0 0 10 10" width="8" height="8" fill="none">
                                                <path d="M1 5l2.5 2.5L9 2" stroke="#05201c" strokeWidth="1.6" />
                                            </svg>
                                        )}
                                    </span>
                                    {s.label}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {stepIndex === 3 && file && (
                    <div className={styles.successBox}>
                        <div className={styles.successIcon}>
                            <svg viewBox="0 0 20 20" width="18" height="18" fill="none">
                                <path d="M4 10l4 4 8-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <h3 style={{ margin: "0 0 4px", fontSize: 15 }}>Saved to your files</h3>
                        <p>{file.name} was verified and recorded against your quota.</p>
                    </div>
                )}

                <div className={styles.modalActions}>
                    {stepIndex !== 3 ? (
                        <Button variant="ghost" size="sm" onClick={onClose}>
                            Cancel
                        </Button>
                    ) : (
                        <Button variant="primary" size="sm" onClick={handleDone}>
                            Done
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}

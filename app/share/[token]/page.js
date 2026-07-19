"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import styles from "./page.module.css";

const TYPE_ICONS = {
    PDF: (
        <path d="M4 2h5l3 3v9H4V2Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    ),
    Image: (
        <>
            <rect x="3" y="3" width="10" height="10" rx="1.4" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="6" cy="6.3" r="1" fill="currentColor" />
            <path d="M3.8 12l3.4-3.6 2 2 2.4-3 2.6 4.6" stroke="currentColor" strokeWidth="1.1" />
        </>
    ),
    Archive: (
        <>
            <rect x="3" y="2.5" width="10" height="11" rx="1" stroke="currentColor" strokeWidth="1.2" />
            <path d="M8 2.5v11" stroke="currentColor" strokeWidth="1" strokeDasharray="1.4 1.4" />
        </>
    ),
    Text: (
        <path d="M4 2h5l3 3v9H4V2ZM6 8h4M6 10.5h4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    ),
    Slides: (
        <rect x="2.5" y="3.5" width="11" height="8" rx="1" stroke="currentColor" strokeWidth="1.2" />
    ),
    Video: (
        <>
            <rect x="2.5" y="4" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="1.2" />
            <path d="M10.5 6.5l3-1.6v6.2l-3-1.6" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        </>
    ),
    Design: (
        <path d="M8 2a6 6 0 1 0 0 12A2 2 0 0 0 10 12a1.4 1.4 0 0 1 1.4-1.4H12a3 3 0 0 0 0-6 6 6 0 0 0-4-2.6Z" stroke="currentColor" strokeWidth="1.1" />
    ),
};

function getFileType(mimeType = "") {
    if (mimeType.includes("pdf")) return "PDF";
    if (mimeType.includes("image")) return "Image";
    if (mimeType.includes("zip")) return "Archive";
    if (mimeType.includes("video")) return "Video";
    if (mimeType.includes("presentation") || mimeType.includes("powerpoint")) return "Slides";
    return "Text";
}

function formatSize(bytes) {
    if (bytes == null) return "—";
    const mb = bytes / (1024 * 1024);
    if (mb >= 1024) return `${(mb / 1024).toFixed(2)} GB`;
    if (mb < 1) return `${Math.round(bytes / 1024)} KB`;
    return `${mb.toFixed(1)} MB`;
}

// Renders the right kind of preview body based on mime type — same
// branching used on the Files page preview overlay.
function PreviewBody({ file }) {
    const mime = file.mimeType || "";

    if (mime.includes("image")) {
        return (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={file.url} alt={file.name} className={styles.previewImage} />
        );
    }

    if (mime.includes("pdf")) {
        return <iframe src={file.url} title={file.name} className={styles.previewFrame} />;
    }

    if (mime.includes("video")) {
        return (
            // eslint-disable-next-line jsx-a11y/media-has-caption
            <video src={file.url} controls className={styles.previewVideo} />
        );
    }

    return (
        <div className={styles.previewFallback}>
            <p>No inline preview available for this file type.</p>
            <a href={file.url} target="_blank" rel="noreferrer" className={styles.previewDownloadBtn}>
                Open in new tab
            </a>
        </div>
    );
}

function ErrorState({ message }) {
    return (
        <div className={styles.page}>
            <header className={styles.topbar}>
                <span className={styles.brand}>AstraVault</span>
            </header>
            <div className={styles.centerWrap}>
                <div className={styles.errorCard}>
                    <div className={styles.errorIcon}>
                        <svg viewBox="0 0 16 16" fill="none">
                            <circle cx="8" cy="8" r="6.4" stroke="currentColor" strokeWidth="1.2" />
                            <path d="M8 5v3.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                            <circle cx="8" cy="10.8" r="0.7" fill="currentColor" />
                        </svg>
                    </div>
                    <h1>Link unavailable</h1>
                    <p>{message}</p>
                    <a href="/" className={styles.homeBtn}>
                        Go to Dashboard
                    </a>
                </div>
            </div>
        </div>
    );
}

export default function SharePage() {
    const { token } = useParams();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [file, setFile] = useState(null);

    useEffect(() => {
        let cancelled = false;

        async function fetchShare() {
            try {
                const res = await fetch(`/api/share/${token}`);
                const response = await res.json();

                console.log(response)

                if (!res.ok || !response.success) {
                    throw new Error(response.message || "This link is invalid or has expired.");
                }

                const data = response.data ?? response;

                const url = data.url || data;
                console.log(url)
                if (!url) {
                    throw new Error("This link is invalid or has expired.");
                }

                if (!cancelled) {
                    setFile({
                        url,
                        name: data.filename || data.name || "Untitled file",
                        mimeType: data.mimeType || "",
                        size: data.size ?? null,
                        permission: data.permission
                    });
                }
            } catch (err) {
                if (!cancelled) {
                    setError(err.message || "This link is invalid or has expired.");
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        if (token) fetchShare();

        return () => {
            cancelled = true;
        };
    }, [token]);

    if (loading) {
        return (
            <div className={styles.page}>
                <header className={styles.topbar}>
                    <span className={styles.brand}>Mini Drive</span>
                </header>
                <div className={styles.centerWrap}>
                    <div className={styles.loadingCard}>
                        <p>Opening shared file…</p>
                    </div>
                </div>
            </div>
        );
    }

    if (error || !file) {
        return <ErrorState message={error || "This link is invalid or has expired."} />;
    }

    const type = getFileType(file.mimeType);

    return (
        <div className={styles.page}>
            <header className={styles.topbar}>
                <span className={styles.brand}>Mini Drive</span>
                {file.permission === "download" && (
                    <a href={file.url} download={file.name} className={styles.headerDownloadBtn}>
                        <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
                            <path d="M8 2v8m0 0 3-3m-3 3-3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M3 13h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                        </svg>
                        Download
                    </a>
                )}
            </header>

            <div className={styles.centerWrap}>
                <div className={styles.previewBox}>
                    <div className={styles.previewHeader}>
                        <div className={styles.previewHeaderInfo}>
                            <div className={styles.fileIcon}>
                                <svg viewBox="0 0 16 16" fill="none">
                                    {TYPE_ICONS[type] ?? TYPE_ICONS.Text}
                                </svg>
                            </div>
                            <div>
                                <h3>{file.name}</h3>
                                {file.size != null && (
                                    <span className={`${styles.fileMeta} mono`}>{formatSize(file.size)}</span>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className={styles.previewContent}>
                        <PreviewBody file={file} />
                    </div>

                    <div className={styles.previewActions}>
                        {file.permission === "download" && (
                            <a href={file.url} download={file.name} className={styles.previewDownloadBtn}>
                                Download
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
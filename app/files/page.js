"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import styles from "./page.module.css";
import AppShell from "@/components/AppShell";
import StorageGauge from "@/components/StorageGauge";
import UploadModal from "@/components/UploadModal";
import AuthModal from "@/components/AuthModal";
import { useUser } from "@clerk/nextjs";
import NextTopLoader from 'nextjs-toploader';
import ConfirmDialog from "@/components/ConfirmDialog";
import ShareDialog from "@/components/ShareDialog";
import RenameDialog from "@/components/RenameDialog";

// const TOTAL_STORAGE_GB = 15;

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

const FILTERS = ["All", "Documents", "Images", "Archive", "Video"];

function typeGroup(type) {
    if (type === "PDF" || type === "Text" || type === "Slides") return "Documents";
    if (type === "Image" || type === "Design") return "Images";
    return type;
}

function formatSize(mb) {
    if (mb >= 1024) return `${(mb / 1024).toFixed(2)} GB`;
    if (mb < 1) return `${Math.round(mb * 1024)} KB`;
    return `${mb.toFixed(1)} MB`;
}

function getFileType(mimeType = "") {
    if (mimeType.includes("pdf")) return "PDF";
    if (mimeType.includes("image")) return "Image";
    if (mimeType.includes("zip")) return "Archive";
    if (mimeType.includes("video")) return "Video";
    if (mimeType.includes("presentation") || mimeType.includes("powerpoint")) return "Slides";
    return "Text";
}

// Renders the right kind of preview body based on mime type.
function PreviewBody({ file, styles }) {
    const mime = file.mimeType || "";

    if (mime.includes("image")) {
        return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
                src={file.url}
                alt={file.name}
                className={styles.previewImage}
            />
        );
    }

    if (mime.includes("pdf")) {
        return (
            <iframe
                src={file.url}
                title={file.name}
                className={styles.previewFrame}
            />
        );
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
            <a
                href={file.url}
                target="_blank"
                rel="noreferrer"
                className={styles.previewDownloadBtn}
            >
                Open in new tab
            </a>
        </div>
    );
}

export default function FilesPage() {
    const { user, isLoaded } = useUser();
    const [files, setFiles] = useState([]);
    const [query, setQuery] = useState("");
    const [filter, setFilter] = useState("All");
    const [modalOpen, setModalOpen] = useState(false);
    const [loadingFiles, setLoadingFiles] = useState(true);
    const [menuOpen, setMenuOpen] = useState(null);

    const [pendingDelete, setPendingDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [toast, setToast] = useState(null)

    const menuRefs = useRef({});

    // Preview overlay state
    const [previewFile, setPreviewFile] = useState(null);
    const [previewLoading, setPreviewLoading] = useState(false);
    const [previewError, setPreviewError] = useState(false);

    // Share dialog state
    const [shareDialog, setShareDialog] = useState(null); // { fileId, fileName }
    const [sharingLink, setSharingLink] = useState(false);

    const [renameDialog, setRenameDialog] = useState(null);
    const [renaming, setRenaming] = useState(false);

    const [totalGB, setTotalGB] = useState(0);
    const [currentPlan, setCurrentPlan] = useState(null);

    // Only re-renders if files are changed
    const usedGB = useMemo(
        () => files.reduce((sum, f) => sum + f.sizeMB, 0) / 1024,
        [files]
    );

    const handlePreview = async (file) => {
        setPreviewFile(file);
        setPreviewLoading(true);
        setPreviewError(false);

        try {
            const res = await fetch(`/api/files/${file.id}`);
            const data = await res.json();

            if (!data.success) {
                throw new Error(data.message);
            }

            const url = data.url || data.data?.url;

            if (!url) {
                throw new Error("No URL in response");
            }

            setPreviewFile({ ...file, url });
        } catch (error) {
            console.error("Preview error:", error);
            setPreviewError(true);
        } finally {
            setPreviewLoading(false);
        }
    };

    const closePreview = () => {
        setPreviewFile(null);
        setPreviewError(false);
    };

    const fetchFiles = async () => {
        try {
            const res = await fetch("/api/files");
            if (!res.ok) {
                throw new Error("Failed to fetch files");
            }

            const response = await res.json();
            const formattedFiles = response.data.map((file) => ({
                id: file._id,
                name: file.filename,
                type: getFileType(file.mimeType),
                sizeMB: file.size / (1024 * 1024),
                folder: file.folderId || "—",
                modified: new Date(file.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric"
                }),
                s3Key: file.s3Key,
                mimeType: file.mimeType
            }));

            setFiles(formattedFiles);
        } catch (error) {
            console.error("Fetching files failed:", error);
        } finally {
            setLoadingFiles(false);
        }
    };

    const fetchProfile = async() => {
        try {
            
            const res = await fetch("/api/profile")
            if(!res.ok){
                throw new Error("Failed to fetch profile")
            }

            const response = await res.json();
            console.log(response);
            
            setTotalGB(response.data.subscription.subscriptionId.storageLimit.value)
            setCurrentPlan(response.data.subscription.subscriptionId.subscriptionPlan)

        } catch (error) {
            console.error("Fetching profile failed:", error);
        }
    }

    useEffect(() => {
        if (user) {
            fetchFiles();
            fetchProfile();
        }

        const handleClickOutside = (e) => {
            if (
                menuOpen &&
                !menuRefs.current[menuOpen]?.contains(e.target)
            ) {
                setMenuOpen(null);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => document.removeEventListener("mousedown", handleClickOutside);

    }, [user, menuOpen]);

    // Handle file actions
    const handleDownload = async (fileId, e) => {
        e.stopPropagation();

        try {
            const res = await fetch(`/api/files/${fileId}`);
            const response = await res.json();

            if (response.success && response.url) {
                // window.open(response.url, "_blank");
                window.location.href = response.url
            }
        } catch (error) {
            console.error("Download error:", error);
        }

        setMenuOpen(null);
    };

    const handleDelete = (file, e) => {
        e.stopPropagation();

        setPendingDelete(file);
        setMenuOpen(null);
    };

    const confirmDelete = async () => {
        if (!pendingDelete) return;

        try {
            setDeleting(true);

            const res = await fetch(`/api/files/${pendingDelete.id}`, {
                method: "DELETE",
            });

            if (!res.ok) {
                throw new Error("Delete failed");
            }

            await fetchFiles();

            setPendingDelete(null);

        } catch (error) {
            console.error("Delete error:", error);
        } finally {
            setDeleting(false);
        }
    };

    const confirmRename = async (newName) => {
        if (!renameDialog) return;

        try {
            setRenaming(true);

            const res = await fetch(
                `/api/files/${renameDialog.fileId}/rename`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        newfilename: newName,
                    }),
                }
            );

            const data = await res.json();

            if (!data.success) {
                throw new Error(data.message);
            }

            await fetchFiles();

            setRenameDialog(null);

        } catch (error) {
            console.error("Rename failed:", error);
        } finally {
            setRenaming(false);
        }
    };

    const handleRename = (file, e) => {
        e.stopPropagation();

        setRenameDialog({
            fileId: file.id,
            fileName: file.name,
        });

        setMenuOpen(null);
    };

    // Opens the share dialog for a file instead of creating the link
    // immediately — link options (accessibility / expiry / active) are
    // chosen there before we hit the API.
    const openShareDialog = (file, e) => {
        e.stopPropagation();
        setShareDialog({ fileId: file.id, fileName: file.name });
        setMenuOpen(null);
    };

    const handleCreateShare = async ({ accessibility, expiresAt, active }) => {
        if (!shareDialog) return;

        setSharingLink(true);

        try {
            const res = await fetch("/api/share/create", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    fileId: shareDialog.fileId,
                    accessibility,
                    expiresAt,
                    active
                })
            });

            const response = await res.json();

            if (!response.success) {
                throw new Error(response.message);
            }

            await navigator.clipboard.writeText(response.url);

            setToast({
                message: `Link copied to clipboard`,
            });

            setShareDialog(null);
        } catch (error) {
            console.error("Share error:", error);
            setToast({
                message: `Couldn't create share link`,
            });
        } finally {
            setSharingLink(false);
        }

        setTimeout(() => setToast(null), 3600);
    };

    if (!isLoaded) {
        return <NextTopLoader />;
    }

    if (!user) {
        return (
            <>
                <AppShell
                    user={{
                        name: "Guest",
                        email: "",
                        usedGB: 0,
                        totalGB: TOTAL_STORAGE_GB
                    }}
                >
                    <div className={styles.head}>
                        <h1 className={styles.h1}>Files</h1>
                        <p className={styles.sub}>Sign in to manage your files</p>
                    </div>
                </AppShell>
                <AuthModal />
            </>
        );
    }

    const visible = files.filter((f) => {
        const matchesQuery = f.name.toLowerCase().includes(query.toLowerCase());
        const matchesFilter = filter === "All" || typeGroup(f.type) === filter;
        return matchesQuery && matchesFilter;
    });

    const handleUploaded = () => {
        fetchFiles();
        setModalOpen(false);
    };

    return (
        <AppShell
            user={{
                name: user.fullName || "User",
                email: user.primaryEmailAddress?.emailAddress || "",
                usedGB,
                totalGB: totalGB
            }}
        >
            <div className={styles.head}>
                <div>
                    <div className={styles.titleRow}>
                        <h1 className={styles.h1}>Files</h1>
                        <span className={styles.planTag}>{currentPlan}</span>
                    </div>
                    <p className={styles.sub}>
                        {files.length} files across {new Set(files.map((f) => f.folder)).size} folders
                    </p>
                </div>
            </div>

            <div className={styles.summaryRow}>
                <div className={styles.summaryCell}>
                    <StorageGauge usedGB={usedGB} totalGB={totalGB} label="Storage used" ticks={12} />
                </div>
                <div className={styles.summaryCell}>
                    <div className={styles.summaryLabel}>Total files</div>
                    <div className={`${styles.summaryValue} mono`}>{files.length}</div>
                </div>
                <div className={styles.summaryCell}>
                    <div className={styles.summaryLabel}>Last upload</div>
                    <div className={`${styles.summaryValue} mono`}>
                        {files[0]?.modified ?? "—"}
                    </div>
                </div>
            </div>

            <div className={styles.toolbar}>
                <div className={styles.searchWrap}>
                    <svg className={styles.searchIcon} viewBox="0 0 16 16" fill="none">
                        <circle cx="7" cy="7" r="4.4" stroke="currentColor" strokeWidth="1.3" />
                        <path d="M13 13l-2.6-2.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                    </svg>
                    <input
                        className={styles.search}
                        placeholder="Search files by name…"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </div>

                <div className={styles.filters}>
                    {FILTERS.map((f) => (
                        <button
                            key={f}
                            className={styles.filterChip}
                            data-active={filter === f}
                            onClick={() => setFilter(f)}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                <div style={{ marginLeft: 12 }}>
                    <UploadButton onClick={() => setModalOpen(true)} />
                </div>
            </div>

            {loadingFiles && (
                <div className={styles.emptyState}>
                    <h3>Loading files...</h3>
                </div>
            )}

            <div className={styles.table}>
                <div className={styles.tableHead}>
                    <span className={styles.th}>Name</span>
                    <span className={styles.th}>Type</span>
                    <span className={styles.th}>Size</span>
                    <span className={styles.th}>Folder</span>
                    <span className={styles.th}>Modified</span>
                    <span />
                </div>

                {visible.length === 0 && !loadingFiles && (
                    <div className={styles.emptyState}>
                        <h3>Nothing matches “{query}”</h3>
                        <p>Try a different name, or clear the filter above.</p>
                    </div>
                )}

                {visible.map((f) => (
                    <div
                        className={styles.row}
                        key={f.id}
                        onClick={() => handlePreview(f)}
                        style={{ cursor: "pointer" }}
                    >
                        <div className={styles.fileCell}>
                            <div className={styles.fileIcon}>
                                <svg viewBox="0 0 16 16" fill="none">
                                    {TYPE_ICONS[f.type] ?? TYPE_ICONS.Text}
                                </svg>
                            </div>
                            <div className={styles.fileNames}>
                                <div className={styles.fileName}>{f.name}</div>
                                <div className={styles.fileFolder}>{f.folder}</div>
                            </div>
                        </div>
                        <span className={styles.cell}>{f.type}</span>
                        <span className={`${styles.cell} mono`}>{formatSize(f.sizeMB)}</span>
                        <span className={`${styles.cell} ${styles.hideSm}`}>{f.folder}</span>
                        <span className={`${styles.cell} ${styles.hideSm} mono`}>{f.modified}</span>
                        <div
                            className={styles.menuWrap}
                            ref={(el) => (menuRefs.current[f.id] = el)}>
                            <button
                                className={styles.rowMenu}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setMenuOpen(menuOpen === f.id ? null : f.id);
                                }}
                                aria-label="More actions"
                            >
                                <svg viewBox="0 0 16 16" width="15" height="15" fill="none">
                                    <circle cx="8" cy="3.2" r="1.15" fill="currentColor" />
                                    <circle cx="8" cy="8" r="1.15" fill="currentColor" />
                                    <circle cx="8" cy="12.8" r="1.15" fill="currentColor" />
                                </svg>
                            </button>
                            {menuOpen === f.id && (
                                <div
                                    className={styles.menu}
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <button onClick={(e) => handleDownload(f.id, e)}>
                                        Download
                                    </button>
                                    <button onClick={(e) => openShareDialog(f, e)}>
                                        Share
                                    </button>
                                    <button onClick={(e) => handleRename(f, e)}>
                                        Rename
                                    </button>
                                    <button
                                        className={styles.menuDanger}
                                        onClick={(e) => handleDelete(f, e)}
                                    >
                                        Move to Trash
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {modalOpen && (
                <UploadModal onClose={() => setModalOpen(false)} onUploaded={handleUploaded} />
            )}

            {previewFile && (
                <div className={styles.previewOverlay} onClick={closePreview}>
                    <div
                        className={styles.previewBox}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className={styles.previewHeader}>
                            <div className={styles.previewHeaderInfo}>
                                <div className={styles.fileIcon}>
                                    <svg viewBox="0 0 16 16" fill="none">
                                        {TYPE_ICONS[previewFile.type] ?? TYPE_ICONS.Text}
                                    </svg>
                                </div>
                                <h3>{previewFile.name}</h3>
                            </div>
                            <button
                                className={styles.previewClose}
                                onClick={closePreview}
                                aria-label="Close preview"
                            >
                                ×
                            </button>
                        </div>

                        <div className={styles.previewContent}>
                            {previewLoading && (
                                <div className={styles.previewFallback}>
                                    <p>Loading preview…</p>
                                </div>
                            )}

                            {!previewLoading && previewError && (
                                <div className={styles.previewFallback}>
                                    <p>Couldn’t load a preview for this file.</p>
                                </div>
                            )}

                            {!previewLoading && !previewError && previewFile.url && (
                                <PreviewBody file={previewFile} styles={styles} />
                            )}
                        </div>

                        {!previewLoading && previewFile.url && (
                            <div className={styles.previewActions}>
                                <a
                                    href={previewFile.url}
                                    download={previewFile.name}
                                    className={styles.previewDownloadBtn}
                                >
                                    Download
                                </a>
                            </div>
                        )}


                    </div>
                </div>
            )}
            {pendingDelete && (
                <ConfirmDialog
                    title="Delete this file?"
                    body={
                        <>
                            “<b>{pendingDelete.name}</b>” will be moved to trash.
                        </>
                    }
                    confirmLabel="Move to trash"
                    tone="danger"
                    loading={deleting}
                    onConfirm={confirmDelete}
                    onCancel={() => setPendingDelete(null)}
                />
            )}

            {renameDialog && (
                <RenameDialog
                    fileName={renameDialog.fileName}
                    loading={renaming}
                    onCancel={() => setRenameDialog(null)}
                    onConfirm={confirmRename}
                />
            )}

            {shareDialog && (
                <ShareDialog
                    fileName={shareDialog.fileName}
                    loading={sharingLink}
                    onCancel={() => setShareDialog(null)}
                    onConfirm={handleCreateShare}
                />
            )}

            {toast && (
                <div className={styles.toast}>
                    {toast.message}
                    <button onClick={() => setToast(null)}>Dismiss</button>
                </div>
            )}
        </AppShell>
    );
}

function UploadButton({ onClick }) {
    return (
        <button
            onClick={onClick}
            style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "var(--color-accent)",
                color: "#05201c",
                border: "none",
                borderRadius: "var(--radius-sm)",
                padding: "9px 16px",
                fontSize: 13.5,
                fontWeight: 500,
                cursor: "pointer",
            }}
        >
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
                <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            Upload file
        </button>
    );
}
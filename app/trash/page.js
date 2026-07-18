"use client";

import { useMemo, useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import styles from "./page.module.css";
import AppShell from "../../components/AppShell";
import Button from "../../components/Button";
import PreviewModal from "../../components/PreviewModal";
import ConfirmDialog from "../../components/ConfirmDialog";
import { FileTypeIcon, formatSize } from "../../components/fileIcons";

const TOTAL_GB = 15;

// Placeholder data — Mini Drive doesn't have a metadata backend yet, so
// this stands in for what `GET /api/files?trashed=true` would return.
const SEED_TRASH = [
    {
        id: "t1",
        name: "old-invoice-0032.pdf",
        type: "PDF",
        sizeMB: 0.6,
        folder: "Billing",
        deletedAt: "Jul 15",
        daysLeft: 27,
    },
    {
        id: "t2",
        name: "draft-logo-v3.fig",
        type: "Design",
        sizeMB: 4.1,
        folder: "Marketing",
        deletedAt: "Jul 12",
        daysLeft: 24,
    },
    {
        id: "t3",
        name: "screenshot-2026-07-01.png",
        type: "Image",
        sizeMB: 2.8,
        folder: "—",
        deletedAt: "Jul 9",
        daysLeft: 21,
    },
    {
        id: "t4",
        name: "meeting-notes-old.md",
        type: "Text",
        sizeMB: 0.002,
        folder: "Reports",
        deletedAt: "Jun 30",
        daysLeft: 4,
    },
    {
        id: "t5",
        name: "duplicate-backup.zip",
        type: "Archive",
        sizeMB: 812,
        folder: "Archive",
        deletedAt: "Jun 27",
        daysLeft: 1,
    },
    {
        id: "t6",
        name: "unused-b-roll.mov",
        type: "Video",
        sizeMB: 940,
        folder: "Marketing",
        deletedAt: "Jul 16",
        daysLeft: 29,
    },
];

export default function TrashPage() {
    const { isLoaded, user } = useUser();

    const [items, setItems] = useState([]);
    const [query, setQuery] = useState("");
    const [removingId, setRemovingId] = useState(null);
    const [previewFile, setPreviewFile] = useState(null);
    const [pendingDelete, setPendingDelete] = useState(null); // single item, from row or preview
    const [emptyingTrash, setEmptyingTrash] = useState(false);
    const [toast, setToast] = useState(null);
    const [files, setFiles] = useState([]);
    const [loadingFiles, setLoadingFiles] = useState(true);
    const [deletingId, setDeletingId] = useState(null);

    const TOTAL_STORAGE_GB = 15;

    const reclaimableGB = useMemo(
        () => items.reduce((sum, f) => sum + f.sizeMB, 0) / 1024,
        [items]
    );

    const usedGB = useMemo(
            () => files.reduce((sum, f) => sum + f.sizeMB, 0) / 1024,
            [files]
    );

    const soonestExpiry = useMemo(
        () => (items.length ? Math.min(...items.map((f) => f.daysLeft)) : null),
        [items]
    );

    const visible = items.filter((f) =>
        f.name.toLowerCase().includes(query.toLowerCase())
    );

    function removeItem(id, { silent } = {}) {
        if (!id) return;

        setRemovingId(id);
        setTimeout(() => {
            setItems((prev) => prev.filter((f) => f.id !== id));
            setRemovingId(null);
        }, silent ? 0 : 180);
    }

    async function handleRestore(file) {
        if (!file) return;

        try {
            const res = await fetch(`/api/files/${file.id}/restore`, {
                method: "PATCH",
            });

            const data = await res.json();

            if (!data.success) {
                throw new Error(data.message);
            }

            // Update UI only after DB update succeeds
            setPreviewFile(null);
            removeItem(file.id);

            setToast({
                message: `Restored “${file.name}” to ${
                    file.folder === "—" ? "My files" : file.folder
                }`,
            });

        } catch (error) {
            console.error("Restore failed:", error);

            setToast({
                message: "Failed to restore file",
            });
        }

        setTimeout(() => setToast(null), 3600);
    }

    async function handleDeleteForever(file) {
        if (!file) return;

        try {

            setDeletingId(file.id)

            const res = await fetch(`/api/files/${file.id}/remove`, {
                method: "DELETE",
            });

            const data = await res.json();

            if (!data.success) {
                throw new Error(data.message);
            }

            // Update UI only after DB update succeeds
            setPreviewFile(null);
            removeItem(file.id);

            setToast({
                message: `Deleted “${file.name}” Permanently`,
            });
        } catch (error) {
            console.error("Delete failed:", error);

            setToast({
                message: "Failed to delete file",
            });
        } finally{
            setDeletingId(null)
        }

        setTimeout(() => setToast(null), 3600);
    }

    async function confirmDeleteForever() {
        if (!pendingDelete) return;

        await handleDeleteForever(pendingDelete);

        setPendingDelete(null);
    }

    function confirmEmptyTrash() {
        setItems([]);
        setEmptyingTrash(false);
        setToast({ message: "Trash emptied" });
        setTimeout(() => setToast(null), 3600);
    }

    function getFileType(mimeType = "") {
        if (mimeType.includes("pdf")) return "PDF";
        if (mimeType.includes("image")) return "Image";
        if (mimeType.includes("zip")) return "Archive";
        if (mimeType.includes("video")) return "Video";
        if (mimeType.includes("presentation") || mimeType.includes("powerpoint")) return "Slides";
        return "Text";
    }

    const fetchFiles = async () => {
        try {
            const res = await fetch("/api/trash");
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
                deletedAt: new Date(file.deletedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric"
                }),
                s3Key: file.s3Key,
                mimeType: file.mimeType
            }));

            setFiles(formattedFiles);
            setItems(formattedFiles);
        } catch (error) {
            console.error("Fetching files failed:", error);
        } finally {
            setLoadingFiles(false);
        }
    };

    useEffect(() => {
            if (user) {
                fetchFiles();
            }
    }, [user]);

    if (!isLoaded) {
        return (
            <div className={styles.loadingScreen}>
                <span className="mono">Loading your trash…</span>
            </div>
        );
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

    return (
        <AppShell user={{
                name: user.fullName || "User",
                email: user.primaryEmailAddress?.emailAddress || "",
                usedGB,
                totalGB: TOTAL_STORAGE_GB
            }}>
            <div className={styles.head}>
                <div>
                    <div className={styles.headText}>
                        <h1 className={styles.h1}>Trash</h1>
                    </div>
                    <p className={styles.sub}>
                        {items.length} item{items.length === 1 ? "" : "s"} · deleted files are kept for 30 days
                    </p>
                </div>
                <div className={styles.retentionNote}>
                    <svg viewBox="0 0 16 16" width="13" height="13" fill="none">
                        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2" />
                        <path d="M8 5v3.4M8 10.6h.01" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                    Auto-deletes after 30 days
                </div>
            </div>

            <div className={styles.summaryRow}>
                <div className={styles.summaryCell}>
                    <div className={styles.summaryLabel}>Items in trash</div>
                    <div className={`${styles.summaryValue} mono`}>{items.length}</div>
                </div>
                <div className={styles.summaryCell}>
                    <div className={styles.summaryLabel}>Space to reclaim</div>
                    <div className={`${styles.summaryValue} mono`}>
                        {reclaimableGB >= 1
                            ? `${reclaimableGB.toFixed(2)} GB`
                            : `${Math.round(reclaimableGB * 1024)} MB`}
                    </div>
                </div>
                <div className={styles.summaryCell}>
                    <div className={styles.summaryLabel}>Next auto-delete</div>
                    <div className={`${styles.summaryValue} mono`}>
                        {soonestExpiry === null ? "—" : `${soonestExpiry} ${soonestExpiry === 1 ? "day" : "days"}`}
                    </div>
                    <div className={styles.summaryHint}>
                        Restore anything you still need before it&apos;s gone for good.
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
                        placeholder="Search trash…"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </div>

                <Button
                    variant="danger"
                    size="sm"
                    className={styles.emptyTrashBtn}
                    onClick={() => setEmptyingTrash(true)}
                    disabled={items.length === 0}
                >
                    Empty trash
                </Button>
            </div>

            <div className={styles.table}>
                <div className={styles.tableHead}>
                    <span className={styles.th}>Name</span>
                    <span className={styles.th}>Size</span>
                    <span className={styles.th}>Deleted</span>
                    <span className={styles.th}>Expires</span>
                    <span className={styles.th}>Folder</span>
                    <span />
                </div>

                {visible.length === 0 && items.length > 0 && (
                    <div className={styles.emptyState}>
                        <h3>Nothing matches “{query}”</h3>
                        <p>Try a different name, or clear the search above.</p>
                    </div>
                )}

                {items.length === 0 && (
                    <div className={styles.emptyState}>
                        <div className={styles.iconWrap}>
                            <svg viewBox="0 0 16 16" width="18" height="18" fill="none">
                                <path
                                    d="M3 4.5h10M6.2 4.5V3.3a1 1 0 0 1 1-1h1.6a1 1 0 0 1 1 1v1.2"
                                    stroke="currentColor"
                                    strokeWidth="1.2"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M3.9 4.5l.5 8.1a1.5 1.5 0 0 0 1.5 1.4h4.2a1.5 1.5 0 0 0 1.5-1.4l.5-8.1"
                                    stroke="currentColor"
                                    strokeWidth="1.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>
                        <h3>Trash is empty</h3>
                        <p>Files you delete from Mini Drive will show up here for 30 days.</p>
                    </div>
                )}

                {visible.map((f) => (
                    <div className={styles.row} key={f.id} data-removing={removingId === f.id}>
                        <div className={styles.fileCell} onClick={() => setPreviewFile(f)}>
                            <div className={styles.fileIcon}>
                                <FileTypeIcon type={f.type} />
                            </div>
                            <div className={styles.fileNames}>
                                <div className={styles.fileName}>{f.name}</div>
                                <div className={styles.fileFolder}>{f.type}</div>
                            </div>
                        </div>
                        <span className={`${styles.cell} mono`}>{formatSize(f.sizeMB)}</span>
                        <span className={`${styles.cell} mono`}>{f.deletedAt}</span>
                        <span className={styles.cell}>
                            <span className={styles.expiry}>
                                <span className={styles.expiryDot} data-soon={f.daysLeft <= 5} />
                                {f.daysLeft} {f.daysLeft === 1 ? "day" : "days"}
                            </span>
                        </span>
                        <span className={`${styles.cell} ${styles.hideSm}`}>{f.folder}</span>
                        <div className={styles.rowActions}>
                            <button
                                className={styles.iconBtn}
                                onClick={() => setPreviewFile(f)}
                                aria-label={`Preview ${f.name}`}
                                title="Preview"
                            >
                                <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
                                    <path
                                        d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8Z"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                    />
                                    <circle cx="8" cy="8" r="1.8" stroke="currentColor" strokeWidth="1.2" />
                                </svg>
                            </button>
                            <button
                                className={styles.iconBtn}
                                data-tone="accent"
                                onClick={() => handleRestore(f)}
                                aria-label={`Restore ${f.name}`}
                                title="Restore"
                            >
                                <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
                                    <path
                                        d="M2.5 8a5.5 5.5 0 1 0 1.8-4.1"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                        strokeLinecap="round"
                                    />
                                    <path d="M2 2.5v3.4h3.4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                            <button
                                className={styles.iconBtn}
                                data-tone="danger"
                                onClick={() => setPendingDelete(f)}
                                aria-label={`Delete ${f.name} forever`}
                                title="Delete forever"
                            >
                                <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
                                    <path d="M3 4.5h10M6.6 4.5V3.3a1 1 0 0 1 1-1h.8a1 1 0 0 1 1 1v1.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                                    <path d="M3.9 4.5l.5 8.1a1.5 1.5 0 0 0 1.5 1.4h4.2a1.5 1.5 0 0 0 1.5-1.4l.5-8.1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {previewFile && (
                <PreviewModal
                    file={previewFile}
                    onClose={() => setPreviewFile(null)}
                    onRestore={handleRestore}
                    onDeleteForever={handleDeleteForever}
                />
            )}

            {pendingDelete && (
                <ConfirmDialog
                    title="Delete this file forever?"
                    body={
                        <>
                            “<b>{pendingDelete.name}</b>” will be permanently deleted.
                            This can't be undone.
                        </>
                    }
                    confirmLabel={deletingId ? "Deleting..." : "Delete forever"}
                    tone="danger"
                    disabled={!!deletingId}
                    loading={!!deletingId}
                    onConfirm={confirmDeleteForever}
                    onCancel={() => !deletingId && setPendingDelete(null)}
                />
            )}

            {emptyingTrash && (
                <ConfirmDialog
                    title="Empty trash?"
                    body={<>All <b>{items.length}</b> item{items.length === 1 ? "" : "s"} in your trash will be permanently deleted. This can&apos;t be undone.</>}
                    confirmLabel="Empty trash"
                    tone="danger"
                    onConfirm={confirmEmptyTrash}
                    onCancel={() => setEmptyingTrash(false)}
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

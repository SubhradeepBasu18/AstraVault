"use client";

import { useState, useEffect } from "react";
import styles from "./page.module.css";
import AppShell from "../../components/AppShell";
import Button from "../../components/Button";
import StorageGauge from "../../components/StorageGauge";
import { ToggleRow } from "../../components/Toggle";
import AuthModal from "@/components/AuthModal";
import { useUser } from "@clerk/nextjs";
import NextTopLoader from "nextjs-toploader";

const TOTAL_STORAGE_GB = 15;
const usedGB = 0;

// const USER = {
//     name: "Priya Sharma",
//     email: "priya@northlane.studio",
//     usedGB: 6.4,
//     totalGB: 15,
// };

const TABS = [
    { id: "profile", label: "Profile" },
    { id: "security", label: "Security" },
    { id: "notifications", label: "Notifications" },
    { id: "storage", label: "Storage" },
    { id: "danger", label: "Danger zone" },
];

const PLANS = [
    { name: "Free", quota: "15 GB", price: "$0 / mo", current: true },
    { name: "Plus", quota: "200 GB", price: "$6 / mo", current: false },
    { name: "Pro", quota: "2 TB", price: "$18 / mo", current: false },
];

export default function SettingsPage() {
    const {user, isLoaded} = useUser();
    const [activeTab, setActiveTab] = useState("profile");
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        role: "Product designer",
        bio: "Building Mini Drive's marketing site and keeping our asset library in order.",
    });

    const [security, setSecurity] = useState({
        twoFactor: true,
        loginAlerts: true,
        trustedDevicesOnly: false,
    });

    const [notifications, setNotifications] = useState({
        uploadComplete: true,
        quotaWarnings: true,
        weeklyDigest: false,
        productUpdates: false,
    });

    const goTo = (id) => {
        setActiveTab(id);
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const handleSave = (e) => {
        e.preventDefault();
        setSaving(true);
        setSaved(false);

        // TODO: persist `form` to the backend once the account-update endpoint
        // exists. For now this only simulates a save so the UI can be reviewed.
        setTimeout(() => {
            setSaving(false);
            setSaved(true);
            setTimeout(() => setSaved(false), 2400);
        }, 700);
    };

    useEffect(() => {
        if (user) {
            setForm({
                firstName: user.firstName || "",
                lastName: user.lastName || "",
                email: user.primaryEmailAddress?.emailAddress || "",
                role: "Product designer",
                bio: "Building Mini Drive's marketing site and keeping our asset library in order.",
            });
        }
    }, [user]);
    
    if (!isLoaded) {
        return (
            <NextTopLoader/>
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
                        <p className={styles.sub}>
                            Sign in to manage your files
                        </p>
                    </div>
                </AppShell>

                <AuthModal />
            </>
        );
    }

    return (
        <AppShell
            user={{
                name: user.fullName || "User",

                email:
                    user.primaryEmailAddress
                        ?.emailAddress || "",

                usedGB,

                totalGB: TOTAL_STORAGE_GB
            }}
        >
            <div className={styles.head}>
                <h1 className={styles.h1}>Settings</h1>
                <p className={styles.sub}>Manage your profile, security, and storage plan.</p>
            </div>

            <div className={styles.layout}>
                <nav className={styles.tabs} aria-label="Settings sections">
                    {TABS.map((t) => (
                        <button
                            key={t.id}
                            className={styles.tab}
                            data-active={activeTab === t.id}
                            onClick={() => goTo(t.id)}
                        >
                            {t.label}
                        </button>
                    ))}
                </nav>

                <div className={styles.sections}>
                    {/* PROFILE */}
                    <section className={styles.panel} id="profile">
                        <div className={styles.panelHead}>
                            <h2 className={styles.panelTitle}>Profile</h2>
                            <p className={styles.panelDesc}>
                                This information is visible to anyone you share files with.
                            </p>
                        </div>
                        <div className={styles.panelBody}>
                            <div className={styles.profileRow}>
                                <div className={styles.avatarLg}>PS</div>
                                <div>
                                    <div className={styles.profileName}>{form.firstName} {form.lastName}</div>
                                    <div className={styles.profileEmail}>{form.email}</div>
                                </div>
                            </div>

                            <form onSubmit={handleSave}>
                                <div className={styles.formGrid}>
                                    <div className={styles.field}>
                                        <label className={styles.label} htmlFor="firstName">First name</label>
                                        <input
                                            id="firstName"
                                            className={styles.input}
                                            value={form.firstName}
                                            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                                        />
                                    </div>
                                    <div className={styles.field}>
                                        <label className={styles.label} htmlFor="lastName">Last name</label>
                                        <input
                                            id="lastName"
                                            className={styles.input}
                                            value={form.lastName}
                                            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                                        />
                                    </div>
                                    <div className={styles.field}>
                                        <label className={styles.label} htmlFor="email">Email</label>
                                        <input
                                            id="email"
                                            type="email"
                                            className={styles.input}
                                            value={form.email}
                                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                                        />
                                    </div>
                                    <div className={styles.field}>
                                        <label className={styles.label} htmlFor="role">Role</label>
                                        <input
                                            id="role"
                                            className={styles.input}
                                            value={form.role}
                                            onChange={(e) => setForm({ ...form, role: e.target.value })}
                                        />
                                    </div>
                                    <div className={`${styles.field} ${styles.full}`}>
                                        <label className={styles.label} htmlFor="bio">Bio</label>
                                        <textarea
                                            id="bio"
                                            className={styles.textarea}
                                            value={form.bio}
                                            onChange={(e) => setForm({ ...form, bio: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className={styles.formFooter}>
                                    <Button type="submit" variant="primary" size="sm" disabled={saving}>
                                        {saving ? "Saving…" : "Save changes"}
                                    </Button>
                                    {saved && (
                                        <span className={styles.savedNote}>
                                            <svg viewBox="0 0 16 16" width="13" height="13" fill="none">
                                                <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                            Saved
                                        </span>
                                    )}
                                </div>
                            </form>
                        </div>
                    </section>

                    {/* SECURITY */}
                    <section className={styles.panel} id="security">
                        <div className={styles.panelHead}>
                            <h2 className={styles.panelTitle}>Security</h2>
                            <p className={styles.panelDesc}>Control how your account can be accessed.</p>
                        </div>
                        <div className={styles.panelBody}>
                            <ToggleRow
                                title="Two-factor authentication"
                                description="Require a verification code in addition to your password."
                                on={security.twoFactor}
                                onChange={(v) => setSecurity({ ...security, twoFactor: v })}
                            />
                            <ToggleRow
                                title="New sign-in alerts"
                                description="Get an email whenever your account is accessed from a new device."
                                on={security.loginAlerts}
                                onChange={(v) => setSecurity({ ...security, loginAlerts: v })}
                            />
                            <ToggleRow
                                title="Restrict to trusted devices"
                                description="Block sign-in attempts from devices you haven't approved before."
                                on={security.trustedDevicesOnly}
                                onChange={(v) => setSecurity({ ...security, trustedDevicesOnly: v })}
                            />
                        </div>
                    </section>

                    {/* NOTIFICATIONS */}
                    <section className={styles.panel} id="notifications">
                        <div className={styles.panelHead}>
                            <h2 className={styles.panelTitle}>Notifications</h2>
                            <p className={styles.panelDesc}>Choose what Mini Drive emails you about.</p>
                        </div>
                        <div className={styles.panelBody}>
                            <ToggleRow
                                title="Upload complete"
                                description="Notify me once a file finishes uploading and is verified."
                                on={notifications.uploadComplete}
                                onChange={(v) => setNotifications({ ...notifications, uploadComplete: v })}
                            />
                            <ToggleRow
                                title="Storage quota warnings"
                                description="Warn me when I'm close to my plan's storage limit."
                                on={notifications.quotaWarnings}
                                onChange={(v) => setNotifications({ ...notifications, quotaWarnings: v })}
                            />
                            <ToggleRow
                                title="Weekly digest"
                                description="A short summary of what changed in your files this week."
                                on={notifications.weeklyDigest}
                                onChange={(v) => setNotifications({ ...notifications, weeklyDigest: v })}
                            />
                            <ToggleRow
                                title="Product updates"
                                description="Occasional emails about new Mini Drive features."
                                on={notifications.productUpdates}
                                onChange={(v) => setNotifications({ ...notifications, productUpdates: v })}
                            />
                        </div>
                    </section>

                    {/* STORAGE */}
                    <section className={styles.panel} id="storage">
                        <div className={styles.panelHead}>
                            <h2 className={styles.panelTitle}>Storage plan</h2>
                            <p className={styles.panelDesc}>
                                You&apos;re on the Free plan. Upgrade any time — changes apply immediately.
                            </p>
                        </div>
                        <div className={styles.panelBody}>
                            <StorageGauge usedGB={usedGB} totalGB={TOTAL_STORAGE_GB} label="Storage used" ticks={12} />
                            <div className={styles.planGrid}>
                                {PLANS.map((p) => (
                                    <div className={styles.planCard} data-current={p.current} key={p.name}>
                                        {p.current && <span className={styles.planBadge}>Current</span>}
                                        <div className={styles.planName}>{p.name}</div>
                                        <div className={styles.planQuota}>{p.quota}</div>
                                        <div className={styles.planPrice}>{p.price}</div>
                                        <Button variant={p.current ? "secondary" : "primary"} size="sm" full disabled={p.current}>
                                            {p.current ? "Current plan" : "Upgrade"}
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* DANGER ZONE */}
                    <section className={`${styles.panel} ${styles.danger}`} id="danger">
                        <div className={styles.panelHead}>
                            <h2 className={styles.panelTitle}>Danger zone</h2>
                            <p className={styles.panelDesc}>These actions are permanent.</p>
                        </div>
                        <div className={styles.panelBody}>
                            <div className={styles.dangerRow}>
                                <div>
                                    <strong style={{ fontSize: 14 }}>Delete account</strong>
                                    <p>
                                        Permanently deletes your account, all files, and every folder.
                                        This can&apos;t be undone.
                                    </p>
                                </div>
                                <Button variant="danger" size="sm">Delete account</Button>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </AppShell>
    );
}

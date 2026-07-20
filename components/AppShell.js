"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./AppShell.module.css";
import Logo from "./Logo";
import StorageGauge from "./StorageGauge";

const NAV_ITEMS = [
    {
        href: "/files",
        label: "Files",
        icon: (
            <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M2 4.5A1.5 1.5 0 0 1 3.5 3h3l1.2 1.6h4.8A1.5 1.5 0 0 1 14 6.1v6.4A1.5 1.5 0 0 1 12.5 14h-9A1.5 1.5 0 0 1 2 12.5v-8Z"
                    stroke="currentColor"
                    strokeWidth="1.2"
                />
            </svg>
        ),
    },
    {
        href: "/settings",
        label: "Settings",
        icon: (
            <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="8" cy="8" r="2.4" stroke="currentColor" strokeWidth="1.2" />
                <path
                    d="M8 2v1.4M8 12.6V14M14 8h-1.4M3.4 8H2M12.1 3.9l-1 1M4.9 11.1l-1 1M12.1 12.1l-1-1M4.9 4.9l-1-1"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                />
            </svg>
        ),
    },
    {
        href: "/trash",
        label: "Trash",
        icon: (
            <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M3 4.5h10M6.5 4.5V3.3a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v1.2"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M4 4.5l.5 9h7l.5-9"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        ),
    },
    {
        href: "/upgrade",
        label: "Upgrade",
        icon: (
            <svg
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M8 10.5V3.5"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                />

                <path
                    d="M5.5 6L8 3.5L10.5 6"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />

                <path
                    d="M3 10.5V12.2C3 12.64 3.36 13 3.8 13H12.2C12.64 13 13 12.64 13 12.2V10.5"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        ),
    },
];

export default function AppShell({ children, user }) {
    const pathname = usePathname();
    const initials = user?.name
        ? user.name
            .split(" ")
            .map((p) => p[0])
            .slice(0, 2)
            .join("")
            .toUpperCase()
        : "U";

    return (
        <div className={styles.shell}>
            <aside className={styles.sidebar}>
                <div className={styles.sidebarTop}>
                    <Link href="/">
                        <Logo size="sm" />
                    </Link>
                </div>

                <nav className={styles.nav} aria-label="Dashboard navigation">
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={styles.navItem}
                            data-active={pathname === item.href}
                        >
                            <span className={styles.navIcon}>{item.icon}</span>
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className={styles.sidebarBottom}>
                    <div className={styles.gaugeWrap}>
                        <StorageGauge
                            usedGB={user?.usedGB ?? 6.4}
                            totalGB={user?.totalGB ?? 15}
                            label="Plan usage"
                            ticks={8}
                        />
                    </div>
                    <div className={styles.userRow}>
                        <div className={styles.avatar}>{initials}</div>
                        <div className={styles.userInfo}>
                            <div className={styles.userName}>{user?.name ?? "Signed-out"}</div>
                            <div className={styles.userEmail}>{user?.email ?? ""}</div>
                        </div>
                    </div>
                </div>
            </aside>

            <div className={styles.main}>
                <div className={styles.content}>{children}</div>
            </div>
        </div>
    );
}

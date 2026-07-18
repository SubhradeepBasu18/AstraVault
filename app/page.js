"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";
import Logo from "../components/Logo";
import Button from "../components/Button";
import { Toggle } from "../components/Toggle";
import StorageGauge from "../components/StorageGauge";
import { ClerkProvider, Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'

const FEATURES = [
    {
        title: "Signed, direct-to-storage uploads",
        body: "Every upload gets a short-lived, pre-signed URL scoped to your account. Your file moves straight to storage — never through a slow middleman.",
    },
    {
        title: "Quota checked before it counts",
        body: "We verify the object landed and check it against your plan limit before a single byte is recorded against your account.",
    },
    {
        title: "Folders that hold their shape",
        body: "Nest folders as deep as the work requires. Every file keeps a clear path back to where you put it.",
    },
    {
        title: "Search across everything",
        body: "Find a file by name, type, or the folder you vaguely remember dropping it in. No filing system required.",
    },
];

const FLOW = [
    {
        title: "Request a slot",
        body: "Mini Drive issues a signed upload URL scoped to your user ID and, optionally, a destination folder.",
    },
    {
        title: "Upload directly",
        body: "Your file goes straight to object storage over that URL — Mini Drive never proxies the bytes.",
    },
    {
        title: "Confirm and record",
        body: "We verify the object exists, check it against your quota, and save the metadata to your account.",
    },
];

export default function LandingPage() {
    const [signedIn, setSignedIn] = useState(false);

    return (
        <div className={styles.page}>
            <nav className={styles.nav}>
                <Logo />
                <Show when="signed-out">
                    {/* <SignInButton /> */}
                    <SignUpButton>
                        <Button variant="secondary" size="sm">
                            Sign in
                        </Button>
                    </SignUpButton>
                    </Show>
                    <Show when="signed-in">
                    <UserButton />
                </Show>
            </nav>

            <section className={styles.hero}>
                <div className={styles.heroText}>
                    <span className={styles.eyebrow}>Storage that reports back</span>
                    <h1 className={styles.h1}>
                        Every gigabyte, <em>accounted for.</em>
                    </h1>
                    <p className={styles.lede}>
                        AstraVault is a file store built around one idea: you should always know
                        exactly how much room you have left, and exactly where every file lives.
                        No estimates. No surprise limits.
                    </p>
                    <div className={styles.heroActions}>
                        <Button as={Link} href="/files" variant="primary">
                            {signedIn ? "Open your files" : "Get started free"}
                        </Button>
                        <Button as={Link} href="/files" variant="ghost">
                            View demo dashboard →
                        </Button>
                    </div>
                    <div className={styles.heroMeta}>
                        <div className={styles.heroMetaItem}>
                            <span className={`${styles.num} mono`}>15 GB</span>
                            <span className={styles.label}>Free plan quota</span>
                        </div>
                        <div className={styles.heroMetaItem}>
                            <span className={`${styles.num} mono`}>5 min</span>
                            <span className={styles.label}>Upload URL lifetime</span>
                        </div>
                        <div className={styles.heroMetaItem}>
                            <span className={`${styles.num} mono`}>0</span>
                            <span className={styles.label}>Bytes through our servers</span>
                        </div>
                    </div>
                </div>

                <div className={styles.panel} aria-hidden="true">
                    <div className={styles.panelHead}>
                        <span className={styles.panelTitle}>Account · usage</span>
                        <div className={styles.panelDots}>
                            <span />
                            <span />
                            <span />
                        </div>
                    </div>
                    <div className={styles.panelGauge}>
                        <StorageGauge usedGB={6.4} totalGB={15} label="Storage used" ticks={10} />
                    </div>
                    <div className={styles.panelRows}>
                        {[
                            ["quarterly-report.pdf", "2.1 MB · Reports"],
                            ["site-backup-0716.zip", "410 MB · Archive"],
                            ["hero-shot-final.png", "8.4 MB · Marketing"],
                            ["notes.md", "3 KB · —"],
                        ].map(([name, meta]) => (
                            <div className={styles.panelRow} key={name}>
                                <span className={styles.fileDot} />
                                <span className={styles.panelRowName}>{name}</span>
                                <span className={`${styles.panelRowMeta} mono`}>{meta}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={styles.section}>
                <div className={styles.sectionHead}>
                    <div className={styles.sectionEyebrow}>What you get</div>
                    <h2 className={styles.h2}>Built for people who track their space</h2>
                    <p className={styles.sectionLede}>
                        Four things Mini Drive handles precisely, so you don&apos;t have to
                        think about them.
                    </p>
                </div>
                <div className={styles.featureGrid}>
                    {FEATURES.map((f, i) => (
                        <div className={styles.feature} key={f.title}>
                            <div className={`${styles.featureIndex} mono`}>
                                {String(i + 1).padStart(2, "0")}
                            </div>
                            <h3 className={styles.featureTitle}>{f.title}</h3>
                            <p className={styles.featureBody}>{f.body}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <div className={styles.sectionHead}>
                    <div className={styles.sectionEyebrow}>Right now</div>
                    <h2 className={styles.h2}>Live readout</h2>
                    <p className={styles.sectionLede}>
                        A snapshot of what Mini Drive is doing across every account, this
                        month.
                    </p>
                </div>
                <div className={styles.readoutStrip}>
                    <div className={styles.readoutCell}>
                        <div className={styles.readoutCellLabel}>Moved this month</div>
                        <div className={styles.readoutCellValue}>
                            128<small>TB</small>
                        </div>
                    </div>
                    <div className={styles.readoutCell}>
                        <div className={styles.readoutCellLabel}>Avg. upload handshake</div>
                        <div className={styles.readoutCellValue}>
                            42<small>ms</small>
                        </div>
                    </div>
                    <div className={styles.readoutCell}>
                        <div className={styles.readoutCellLabel}>Files stored</div>
                        <div className={styles.readoutCellValue}>
                            2.3<small>M</small>
                        </div>
                    </div>
                    <div className={styles.readoutCell}>
                        <div className={styles.readoutCellLabel}>Uptime, trailing 90d</div>
                        <div className={styles.readoutCellValue}>
                            99.98<small>%</small>
                        </div>
                    </div>
                </div>
            </section>

            <section className={styles.section} style={{ borderBottom: "none" }}>
                <div className={styles.sectionHead}>
                    <div className={styles.sectionEyebrow}>How it works</div>
                    <h2 className={styles.h2}>Three steps, no bottleneck</h2>
                    <p className={styles.sectionLede}>
                        The upload path is designed to stay out of the way.
                    </p>
                </div>
                <div className={styles.flow}>
                    {FLOW.map((step, i) => (
                        <div className={styles.flowStep} key={step.title}>
                            <span className={`${styles.flowNum} mono`}>
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <h3 className={styles.flowTitle}>{step.title}</h3>
                            <p className={styles.flowBody}>{step.body}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className={styles.ctaBand}>
                <h2 className={styles.h2}>Start with 15 GB, free</h2>
                <p className={styles.ctaSub}>
                    No card required. Upgrade the moment the gauge tells you to.
                </p>
                <div className={styles.ctaActions}>
                    <Button as={Link} href="/files" variant="primary">
                        Get started free
                    </Button>
                    <Button as={Link} href="/settings" variant="secondary">
                        See account options
                    </Button>
                </div>
            </section>

            <footer className={styles.footer}>
                <Logo size="sm" />
                <div className={styles.footerLinks}>
                    <Link href="/files">Files</Link>
                    <Link href="/settings">Settings</Link>
                    <a href="#">Status</a>
                </div>
                <span>© 2026 Mini Drive</span>
            </footer>
        </div>
    );
}

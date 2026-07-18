"use client";

import { SignInButton } from "@clerk/nextjs";
import styles from "./AuthModal.module.css";

export default function AuthModal() {
    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <div className={styles.icon}>
                    <svg viewBox="0 0 24 24" fill="none">
                        <path
                            d="M12 8v4m0 4h.01M10.3 3.5 2.7 17a2 2 0 0 0 1.73 3h15.14a2 2 0 0 0 1.73-3L13.7 3.5a2 2 0 0 0-3.4 0Z"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>

                <h2>Authentication required</h2>

                <p>
                    You need to sign in before accessing your files.
                </p>

                <SignInButton className={styles.button}/>
            </div>
        </div>
    );
}
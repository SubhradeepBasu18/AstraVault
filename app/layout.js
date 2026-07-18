import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";


export const metadata = {
    title: "AstraVault — Storage, measured precisely",
    description:
        "AstraVault is a precise, no-nonsense file store. Upload, organize, and track exactly how much room you have left.",
};

export default function RootLayout({ children }) {
    return (
            <ClerkProvider>
                <html lang="en">
                    <body>{children}</body>
                </html>
            </ClerkProvider>
    );
}


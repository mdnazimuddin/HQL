import type { Metadata } from "next";
import { Montserrat, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
    subsets: ["latin"],
    variable: "--font-montserrat",
});

const cormorant = Cormorant_Garamond({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700"],
    variable: "--font-cormorant",
});

export const metadata: Metadata = {
    title: {
        default: "HealthQuest Links | Global Medical Excellence",
        template: "%s | HealthQuest Links"
    },
    description: "The premier access to global medical excellence. Experience a new era of medical tourism with curated listings and world-class care. Launching April 2026.",
    keywords: ["medical tourism", "healthcare directory", "international hospitals", "wellness travel", "global medical excellence", "HealthQuest Links"],
    authors: [{ name: "HealthQuest Links" }],
    creator: "HealthQuest Links",
    publisher: "HealthQuest Links",
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
    metadataBase: new URL("https://healthquestlinks.com"),
    alternates: {
        canonical: "/",
    },
    openGraph: {
        title: "HealthQuest Links | Global Medical Excellence",
        description: "Experience a new era of medical tourism. Curated listings, global excellence, and a seamless journey to wellness.",
        url: "https://healthquestlinks.com",
        siteName: "HealthQuest Links",
        images: [
            {
                url: "/logo.png", // Using logo as a preview for now
                width: 800,
                height: 600,
                alt: "HealthQuest Links Logo",
            },
        ],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "HealthQuest Links | Global Medical Excellence",
        description: "The premier access to global medical excellence. Curated listings and world-class care.",
        images: ["/logo.png"],
    },
    icons: {
        icon: [
            { url: "/logo.png" },
            { url: "/logo.png", sizes: "32x32", type: "image/png" },
        ],
        apple: [
            { url: "/logo.png", sizes: "180x180", type: "image/png" },
        ],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${montserrat.variable} ${cormorant.variable} antialiased font-sans`}>
                {children}
            </body>
        </html>
    );
}

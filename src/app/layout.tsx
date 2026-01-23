import type { Metadata } from "next";
import ClientLayout from "@/components/ClientLayout";
import "../styles/globals.css";

export const metadata: Metadata = {
    title: "Rob Boliver - Modern Canva & AI Solutions",
    description: "Learn how to master Canva and AI with Rob Boliver. Modern design, tutorials, and business solutions.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="pt-BR">
            <body className="antialiased">
                <ClientLayout>
                    {children}
                </ClientLayout>
            </body>
        </html>
    );
}

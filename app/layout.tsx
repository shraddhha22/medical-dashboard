import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { FilesProvider } from "@/context/FilesContext";
import { ToastProvider } from "@/components/ui/ToastContainer";

// Load Inter font
const inter = Inter({ subsets: ["latin"] });

// Metadata for the application
export const metadata: Metadata = {
  title: "Medical Dashboard - Manage Your Health Records",
  description:
    "A comprehensive medical record dashboard to store and manage your health documents securely.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Wrap app with providers */}
        <AuthProvider>
          <FilesProvider>
            <ToastProvider>
              {children}
            </ToastProvider>
          </FilesProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

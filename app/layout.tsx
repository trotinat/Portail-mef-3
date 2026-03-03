import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { RoleProvider } from "@/context/RoleContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Portail RH - Ministère de l'Économie et des Finances",
  description:
    "Portail intégré de gestion des ressources du Ministère de l'Économie et des Finances du Royaume du Maroc",
  keywords: ["MEF", "RH", "Portail", "Ministère", "Finances", "Maroc"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="font-sans bg-slate-50 text-slate-900 antialiased min-h-screen">
        <ThemeProvider>
          <RoleProvider>
            {children}
            <Analytics />
          </RoleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

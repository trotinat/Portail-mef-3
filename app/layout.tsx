/*
----------------------------------------------------
Projet : Portail GISR – Refonte
Auteur : Equipe Front-End BC Skills Group
Dernière modification : 02/03/2026
Description : Layout racine avec système de thèmes avancé et providers globaux.
----------------------------------------------------
*/

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { RoleProvider } from "@/context/RoleContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { BannerProvider } from "@/context/BannerContext";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Métadonnées applicatives pour référencement et indexation ministérielle.
// TODO: Synchroniser avec les standards SEO gouvernementaux et stratégie multi-langue (fr/ar).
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
  // ThemeProvider gère les palettes de couleurs institutionnelles et l'accessibilité (contraste WCAG 2.1 AA).
  // RoleProvider simule actuellement les rôles multi-niveaux (fonctionnaire/manager/gestionnaire).
  // BannerProvider gère les bannières configurables du portail.
  // TODO: Intégrer l'authentification SSO avec rôles extraits depuis SAP ECC via API REST sécurisée (JWT + RBAC).
  return (
    <html lang="fr" className={inter.variable}>
      <body className="font-sans bg-slate-50 text-slate-900 antialiased min-h-screen">
        <ThemeProvider>
          <BannerProvider>
            <RoleProvider>
              {children}
              <Analytics />
            </RoleProvider>
          </BannerProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

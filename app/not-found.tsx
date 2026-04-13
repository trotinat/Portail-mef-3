/*
----------------------------------------------------
Projet : Portail GISR – Refonte
Auteur : Equipe Front-End BC Skills Group
Dernière modification : 23/01/2026
Description : Page d'erreur 404 avec navigation de secours et links d'assistance.
----------------------------------------------------
*/

"use client";

import Link from "next/link";
import { Home, ArrowLeft, Search, HelpCircle, FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* En-tête minimaliste */}
      <header className="w-full py-6 px-8 border-b border-slate-200 bg-white">
        <Link href="/" className="inline-flex items-center gap-3 group">
          <img
            src="/logo.png"
            alt="MEF Logo"
            className="h-10 w-auto"
          />
          <div className="hidden sm:block border-l border-slate-200 pl-3">
            <span className="text-sm font-semibold text-primary-900">
              Portail RH
            </span>
            <p className="text-xs text-slate-500">Ministère de l'Économie et des Finances</p>
          </div>
        </Link>
      </header>

      {/* Contenu principal */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="max-w-lg w-full text-center">
          {/* Illustration 404 */}
          <div className="relative mb-8">
            <div className="w-32 h-32 mx-auto bg-primary-50 rounded-full flex items-center justify-center">
              <FileQuestion className="w-16 h-16 text-primary-300" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-8xl font-bold text-primary-100">404</span>
            </div>
          </div>

          {/* Message */}
          <h1 className="text-2xl font-bold text-slate-900 mb-2">
            Page introuvable
          </h1>
          <p className="text-slate-600 mb-8 max-w-md mx-auto">
            La page que vous recherchez n'existe pas ou a été déplacée. 
            Vérifiez l'URL ou retournez à l'accueil.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="btn-primary"
            >
              <Home className="w-4 h-4" />
              Retour à l'accueil
            </Link>
            <button
              onClick={() => window.history.back()}
              className="btn-secondary"
            >
              <ArrowLeft className="w-4 h-4" />
              Page précédente
            </button>
          </div>

          {/* Liens utiles */}
          <div className="mt-12 pt-8 border-t border-slate-200">
            <p className="text-sm text-slate-500 mb-4">Liens utiles</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/personnel/profil"
                className="text-sm text-primary-900 hover:underline flex items-center gap-1"
              >
                Mon profil
              </Link>
              <Link
                href="/demandes"
                className="text-sm text-primary-900 hover:underline flex items-center gap-1"
              >
                Mes demandes
              </Link>
              <Link
                href="/aide"
                className="text-sm text-primary-900 hover:underline flex items-center gap-1"
              >
                <HelpCircle className="w-3 h-3" />
                Aide
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Pied de page */}
      <footer className="py-6 px-8 border-t border-slate-200 bg-white">
        <p className="text-center text-sm text-slate-500">
          © 2026 Ministère de l'Économie et des Finances - Royaume du Maroc
        </p>
      </footer>
    </div>
  );
}

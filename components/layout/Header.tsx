"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  Bell,
  HelpCircle,
  User,
  ChevronDown,
  Settings,
  LogOut,
  Shield,
  Clock,
  CheckCircle,
  AlertTriangle,
  Info,
  X,
} from "lucide-react";
import { User as UserType } from "@/types";
import { useRoles } from "@/context/RoleContext";
import { getUserInitials } from "@/lib/auth";

interface HeaderProps {
  user: UserType;
}

export function Header({ user }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showRoleSelector, setShowRoleSelector] = useState(false);
  const { selectedRoles, toggleRole } = useRoles();

  const userMenuRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const roleSelectorRef = useRef<HTMLDivElement>(null);

  // Fermer les menus au clic extérieur
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (roleSelectorRef.current && !roleSelectorRef.current.contains(event.target as Node)) {
        setShowRoleSelector(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Notifications mock
  const notifications = [
    {
      id: 1,
      title: "Demande de congé approuvée",
      message: "Votre demande du 15-22 Jan a été validée",
      type: "success" as const,
      time: "Il y a 2h",
      read: false,
    },
    {
      id: 2,
      title: "Nouvelle demande à valider",
      message: "Fatima Zahra demande un congé annuel",
      type: "info" as const,
      time: "Il y a 4h",
      read: false,
    },
    {
      id: 3,
      title: "Rappel: Évaluation annuelle",
      message: "Date limite dans 5 jours",
      type: "warning" as const,
      time: "Hier",
      read: true,
    },
  ];

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle className="w-4 h-4 text-emerald-500" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-amber-500" />;
      case "error":
        return <AlertTriangle className="w-4 h-4 text-rose-500" />;
      default:
        return <Info className="w-4 h-4 text-[#1e3a5f]" />;
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      {/* Barre supérieure - Navy institutionnel */}
      <div className="bg-[#1e3a5f] hidden sm:block">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-9 text-xs">
            <div className="flex items-center gap-4 text-white/90">
              <span className="font-medium">🇲🇦 Royaume du Maroc</span>
              <span className="hidden sm:inline text-white/40">|</span>
              <span className="hidden sm:inline text-white/80">Ministère de l'Économie et des Finances</span>
            </div>
            <div className="flex items-center gap-4 text-amber-300/90">
              <span className="hidden md:flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {new Date().toLocaleDateString("fr-FR", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Barre principale */}
      <div className="px-3 sm:px-6 lg:px-8 bg-white border-b border-slate-200">
        <div className="flex items-center justify-between h-14 gap-3 sm:gap-4 lg:gap-6">
          {/* Logo et titre - Mobile only */}
          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0 lg:hidden">
            <a href="/" className="flex items-center gap-2 sm:gap-3 group">
              <img
                src="/logo.png"
                alt="MEF"
                className="h-8 sm:h-9 w-auto group-hover:scale-105 transition-transform"
              />
              <div className="hidden md:block border-l border-slate-300 pl-2 sm:pl-3">
                <h1 className="text-xs sm:text-sm font-bold text-slate-800 leading-tight">
                  Portail de Gestion RH
                </h1>
                <p className="text-xs text-[#1e3a5f] font-medium hidden md:block">
                  MEF
                </p>
              </div>
            </a>
          </div>

          {/* Barre de recherche - Desktop */}
          <div className="flex-1 max-w-2xl hidden lg:block">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#1e3a5f] transition-colors" />
              <input
                type="text"
                placeholder="Rechercher un service, une demande..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm
                         placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 
                         focus:border-[#1e3a5f]/40 focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2 lg:gap-2">
            {/* Recherche mobile */}
            <button
              onClick={() => setShowSearch(!showSearch)}
              className="lg:hidden p-2 text-slate-500 hover:text-[#1e3a5f] hover:bg-slate-100 rounded-lg transition-colors active:scale-95"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Sélecteur de rôles (Demo) */}
            <div className="relative hidden md:block" ref={roleSelectorRef}>
              <button
                onClick={() => setShowRoleSelector(!showRoleSelector)}
                className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-2 text-xs sm:text-sm text-amber-700 bg-amber-50 
                         hover:bg-amber-100 rounded-lg border border-amber-200 transition-all hover:shadow-sm active:scale-95"
              >
                <Shield className="w-4 h-4" />
                <span className="hidden lg:inline font-semibold">Démo</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${showRoleSelector ? 'rotate-180' : ''}`} />
              </button>

              {showRoleSelector && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-lg shadow-lg border border-slate-200 py-2 animate-fade-in z-50">
                  <div className="px-4 py-3 border-b border-slate-100">
                    <p className="text-sm font-bold text-slate-900">Mode Démonstration</p>
                    <p className="text-xs text-slate-500">Sélectionnez les rôles à afficher</p>
                  </div>
                  <div className="p-2">
                    {(["fonctionnaire", "manager", "gestionnaire"] as const).map((role) => (
                      <label
                        key={role}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors"
                      >
                        <input
                          type="checkbox"
                          checked={selectedRoles.includes(role)}
                          onChange={() => toggleRole(role)}
                          className="w-4 h-4 text-[#1e3a5f] border-slate-300 rounded focus:ring-[#1e3a5f] accent-[#1e3a5f]"
                        />
                        <span className="text-sm text-slate-700 capitalize">{role}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Aide */}
            <button
              className="hidden sm:flex p-2 text-slate-500 hover:text-[#1e3a5f] hover:bg-slate-100 rounded-lg transition-colors active:scale-95"
              title="Aide"
            >
              <HelpCircle className="w-5 h-5" />
            </button>

            {/* Notifications */}
            <div className="relative" ref={notificationsRef}>
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-slate-500 hover:text-[#1e3a5f] hover:bg-slate-100 rounded-lg transition-colors active:scale-95"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white rounded-lg shadow-lg border border-slate-200 animate-fade-in overflow-hidden z-50">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">Notifications</h3>
                      <p className="text-xs text-slate-500">{unreadCount} non lue(s)</p>
                    </div>
                    <button className="text-xs text-[#1e3a5f] hover:text-[#2a4a73] font-medium hover:underline">
                      Tout marquer comme lu
                    </button>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={`flex gap-3 px-4 py-3 hover:bg-slate-50 cursor-pointer border-b border-slate-50 last:border-0 transition-colors ${
                          !notification.read ? "bg-amber-50/50" : ""
                        }`}
                      >
                        <div className="flex-shrink-0 mt-0.5">
                          {getNotificationIcon(notification.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-900 truncate">
                            {notification.title}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {notification.message}
                          </p>
                          <p className="text-xs text-slate-400 mt-1">{notification.time}</p>
                        </div>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-amber-500 rounded-full flex-shrink-0 mt-1.5" />
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="px-4 py-3 border-t border-slate-100 bg-slate-50">
                    <a
                      href="/notifications"
                      className="block text-center text-sm text-[#1e3a5f] font-semibold hover:text-[#2a4a73] hover:underline"
                    >
                      Voir toutes les notifications
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Séparateur vertical */}
            <div className="hidden sm:block w-px h-8 bg-slate-200 mx-1" />

            {/* Menu utilisateur */}
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-1 sm:gap-2 p-1.5 hover:bg-slate-100 rounded-lg transition-colors active:scale-95"
              >
                <div className="w-8 sm:w-9 h-8 sm:h-9 bg-[#1e3a5f] text-white rounded-lg flex items-center justify-center text-xs sm:text-sm font-bold shadow-sm">
                  {getUserInitials(user)}
                </div>
                <div className="hidden lg:block text-left">
                  <p className="text-sm font-medium text-slate-900 leading-tight">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-xs text-slate-500">{user.position || "Fonctionnaire"}</p>
                </div>
                <ChevronDown className="hidden lg:block w-4 h-4 text-slate-400" />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-lg shadow-lg border border-slate-200 overflow-hidden animate-fade-in z-50">
                  <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
                    <p className="text-sm font-bold text-slate-900">
                      {user.firstName} {user.lastName}
                    </p>
                    <p className="text-xs text-slate-500">{user.email}</p>
                    {user.matricule && (
                      <p className="text-xs text-[#1e3a5f] mt-1 font-medium">Mat: {user.matricule}</p>
                    )}
                  </div>
                  <div className="py-2 px-2">
                    <a
                      href="/personnel/profil"
                      className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100 hover:text-[#1e3a5f] rounded-lg transition-colors"
                    >
                      <User className="w-4 h-4" />
                      Mon profil
                    </a>
                    <a
                      href="/parametres"
                      className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100 hover:text-[#1e3a5f] rounded-lg transition-colors"
                    >
                      <Settings className="w-4 h-4" />
                      Paramètres
                    </a>
                    <a
                      href="/aide"
                      className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100 hover:text-[#1e3a5f] rounded-lg transition-colors"
                    >
                      <HelpCircle className="w-4 h-4" />
                      Aide
                    </a>
                  </div>
                  <div className="border-t border-slate-100 pt-2 px-2 pb-2">
                    <button
                      className="flex items-center gap-3 w-full px-3 py-2.5 text-sm text-rose-600 hover:bg-rose-50 rounded-lg transition-colors font-medium"
                    >
                      <LogOut className="w-4 h-4" />
                      Déconnexion
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Barre de recherche mobile */}
        {showSearch && (
          <div className="lg:hidden py-3 px-3 border-t border-slate-100 animate-slide-down">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#1e3a5f] transition-colors" />
              <input
                type="text"
                placeholder="Rechercher..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-10 py-2.5 bg-slate-100 border border-slate-200 rounded-lg text-sm
                         focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f]/40 focus:bg-white transition-all"
                autoFocus
              />
              <button
                onClick={() => setShowSearch(false)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#1e3a5f] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

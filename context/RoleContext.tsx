/*
----------------------------------------------------
Projet : Portail GISR – Refonte
Auteur : Equipe Front-End BC Skills Group
Dernière modification : 23/01/2026
Description : Contexte React pour gestion multi-rôles et filtrage dynamique de contenu.
----------------------------------------------------
*/

"use client";

import React, { createContext, useContext, useState } from "react";
import { UserRole } from "@/types";

interface RoleContextType {
  selectedRoles: UserRole[];
  setSelectedRoles: (roles: UserRole[]) => void;
  toggleRole: (role: UserRole) => void;
  hasRole: (role: UserRole) => boolean;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [selectedRoles, setSelectedRoles] = useState<UserRole[]>([
    "fonctionnaire",
    "manager",
    "gestionnaire",
  ]);

  const toggleRole = (role: UserRole) => {
    setSelectedRoles((prev) => {
      if (prev.includes(role)) {
        // Empêcher de désélectionner tous les rôles
        if (prev.length === 1) return prev;
        return prev.filter((r) => r !== role);
      } else {
        return [...prev, role];
      }
    });
  };

  const hasRole = (role: UserRole) => selectedRoles.includes(role);

  return (
    <RoleContext.Provider
      value={{ selectedRoles, setSelectedRoles, toggleRole, hasRole }}
    >
      {children}
    </RoleContext.Provider>
  );
}

export function useRoles() {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error("useRoles doit être utilisé dans RoleProvider");
  }
  return context;
}

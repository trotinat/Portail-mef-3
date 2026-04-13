"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Navigation } from "@/components/layout/Navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { getCurrentUser } from "@/lib/auth";
import { useRoles } from "@/context/RoleContext";
import {
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Users,
  Eye,
  Download,
  Plus,
  RefreshCw,
  LayoutGrid,
  List,
  X,
  Building2,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";
import { mockAgents, entites, statuts, situationsFamiliales, filterAgents, sortAgents } from "@/lib/mockAgents";
import { Agent } from "@/types/agent";

export default function MonEquipePage() {
  const user = getCurrentUser();
  const { selectedRoles } = useRoles();

  // États pour les filtres
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedEntite, setSelectedEntite] = useState("");
  const [selectedStatut, setSelectedStatut] = useState("");
  const [selectedSituation, setSelectedSituation] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  // États pour le tri
  const [sortField, setSortField] = useState<string>("nomComplet");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  // États pour la pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // État pour le mode d'affichage
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");

  // Filtrage et tri des données
  const filteredAgents = useMemo(() => {
    const filtered = filterAgents(mockAgents, {
      search: searchTerm,
      entite: selectedEntite,
      statut: selectedStatut,
      situationFamiliale: selectedSituation,
    });
    return sortAgents(filtered, sortField, sortOrder);
  }, [searchTerm, selectedEntite, selectedStatut, selectedSituation, sortField, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(filteredAgents.length / itemsPerPage);
  const paginatedAgents = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredAgents.slice(start, start + itemsPerPage);
  }, [filteredAgents, currentPage, itemsPerPage]);

  // Réinitialiser à la page 1 quand les filtres changent
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedEntite, selectedStatut, selectedSituation]);

  // Gestion du tri
  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  // Réinitialiser les filtres
  const resetFilters = () => {
    setSearchTerm("");
    setSelectedEntite("");
    setSelectedStatut("");
    setSelectedSituation("");
  };

  // Composant pour l'indicateur de tri
  const SortIndicator = ({ field }: { field: string }) => {
    if (sortField !== field) return null;
    return sortOrder === "asc" ? (
      <ChevronUp className="w-4 h-4 inline ml-1" />
    ) : (
      <ChevronDown className="w-4 h-4 inline ml-1" />
    );
  };

  // Badge de statut
  const StatusBadge = ({ statut }: { statut: Agent["statut"] }) => {
    const colors: Record<string, string> = {
      Actif: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
      "En congé": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
      Suspendu: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
      Retraité: "bg-slate-100 text-slate-800 dark:bg-slate-700/30 dark:text-slate-400",
      Détaché: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    };
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${colors[statut] || "bg-slate-100 text-slate-800"}`}>
        {statut}
      </span>
    );
  };

  const activeFiltersCount = [selectedEntite, selectedStatut, selectedSituation].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <Sidebar userRoles={selectedRoles} />

      {/* Zone principale de contenu */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Conteneur fixe de l'en-tête et de la navigation */}
        <div className="sticky top-0 z-50 bg-white">
          <Header user={user} />
          <Navigation userRoles={selectedRoles} />
        </div>

        {/* Contenu de la page */}
        <main className="flex-1 overflow-y-auto">
          {/* En-tête de page */}
          <div className="bg-white dark:bg-slate-800 border-b border-[var(--border-default)] dark:border-slate-700">
            <div className="px-6 py-4">
              {/* Fil d'Ariane */}
              <nav className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-4">
                <Link href="/" className="hover:text-[var(--action-light)]">Accueil</Link>
                <ChevronRight className="w-4 h-4" />
                <Link href="/e-services" className="hover:text-[var(--action-light)]">e-Services</Link>
                <ChevronRight className="w-4 h-4" />
                <span className="text-slate-900 dark:text-white font-medium">Mon équipe</span>
              </nav>

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
                    <Users className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                      Mon équipe
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400">
                      Gestion des membres de l&apos;équipe • {filteredAgents.length} agent(s)
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-700 border border-[var(--border-default)] dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors">
                    <Download className="w-4 h-4" />
                    Exporter
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-[var(--action-light)] text-white rounded-lg text-sm font-medium hover:bg-[var(--action-hover)] transition-colors shadow-sm">
                    <Plus className="w-4 h-4" />
                    Ajouter un membre
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Zone de contenu */}
          <div className="p-6">
            {/* Barre de recherche et filtres */}
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-[var(--border-default)] dark:border-slate-700 p-4 mb-6 shadow-sm">
              <div className="flex flex-col lg:flex-row gap-4">
                {/* Recherche */}
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Rechercher par nom, matricule ou email..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-700/50 border border-[var(--border-default)] dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--action-light)] focus:border-transparent dark:text-white dark:placeholder-slate-400"
                    />
                    {searchTerm && (
                      <button
                        onClick={() => setSearchTerm("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Boutons de contrôle */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      showFilters || activeFiltersCount > 0
                        ? "bg-[var(--action-light)] text-white"
                        : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600"
                    }`}
                  >
                    <Filter className="w-4 h-4" />
                    Filtres
                    {activeFiltersCount > 0 && (
                      <span className="bg-white/20 text-white px-1.5 py-0.5 rounded-full text-xs">
                        {activeFiltersCount}
                      </span>
                    )}
                  </button>

                  <div className="flex items-center border border-[var(--border-default)] dark:border-slate-600 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setViewMode("table")}
                      className={`p-2.5 ${viewMode === "table" ? "bg-[var(--action-light)] text-white" : "bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300"}`}
                      title="Vue tableau"
                    >
                  <List className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("cards")}
                  className={`p-2.5 ${viewMode === "cards" ? "bg-[var(--action-light)] text-white" : "bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300"}`}
                  title="Vue cartes"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={resetFilters}
                className="p-2.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                title="Réinitialiser"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Panneau de filtres */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-[var(--border-default)] dark:border-slate-700 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Entité
                </label>
                <select
                  value={selectedEntite}
                  onChange={(e) => setSelectedEntite(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-[var(--border-default)] dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--action-light)] dark:text-white"
                >
                  <option value="">Toutes les entités</option>
                  {entites.map((e) => (
                    <option key={e} value={e}>{e}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Statut
                </label>
                <select
                  value={selectedStatut}
                  onChange={(e) => setSelectedStatut(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-[var(--border-default)] dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--action-light)] dark:text-white"
                >
                  <option value="">Tous les statuts</option>
                  {statuts.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Situation familiale
                </label>
                <select
                  value={selectedSituation}
                  onChange={(e) => setSelectedSituation(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-[var(--border-default)] dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--action-light)] dark:text-white"
                >
                  <option value="">Toutes</option>
                  {situationsFamiliales.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Vue Tableau */}
        {viewMode === "table" && (
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-[var(--border-default)] dark:border-slate-700 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-[var(--border-default)] dark:border-slate-700">
                    <th
                      className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
                      onClick={() => handleSort("matricule")}
                    >
                      Matricule <SortIndicator field="matricule" />
                    </th>
                    <th
                      className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
                      onClick={() => handleSort("nomComplet")}
                    >
                      Nom & Prénom <SortIndicator field="nomComplet" />
                    </th>
                    <th
                      className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
                      onClick={() => handleSort("dateNaissance")}
                    >
                      Date de naissance <SortIndicator field="dateNaissance" />
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                      Situation
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                      Enfants
                    </th>
                    <th
                      className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
                      onClick={() => handleSort("entite")}
                    >
                      Entité / Ville <SortIndicator field="entite" />
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                      Email
                    </th>
                    <th
                      className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
                      onClick={() => handleSort("statut")}
                    >
                      Statut <SortIndicator field="statut" />
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-default)] dark:divide-slate-700">
                  {paginatedAgents.map((agent) => (
                    <tr
                      key={agent.id}
                      className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
                    >
                      <td className="px-4 py-3.5">
                        <span className="font-mono text-sm text-slate-900 dark:text-white">{agent.matricule}</span>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-medium text-sm shadow-sm">
                            {agent.prenom[0]}{agent.nom[0]}
                          </div>
                          <div>
                            <div className="font-medium text-slate-900 dark:text-white">{agent.nom} {agent.prenom}</div>
                            <div className="text-xs text-slate-500 dark:text-slate-400">{agent.informationsAdministratives.grade}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-sm text-slate-600 dark:text-slate-300">
                        {agent.dateNaissance}
                      </td>
                      <td className="px-4 py-3.5 text-sm text-slate-600 dark:text-slate-300">
                        {agent.situationFamiliale}
                      </td>
                      <td className="px-4 py-3.5 text-sm text-slate-600 dark:text-slate-300 text-center">
                        {agent.nombreEnfants}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-1.5 text-sm">
                          <Building2 className="w-3.5 h-3.5 text-slate-400" />
                          <span className="text-slate-900 dark:text-white font-medium">{agent.entite}</span>
                          <span className="text-slate-400 dark:text-slate-500">/</span>
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          <span className="text-slate-600 dark:text-slate-300">{agent.ville}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <a
                          href={`mailto:${agent.coordonneesProfessionnelles.email}`}
                          className="text-sm text-[var(--action-light)] hover:underline flex items-center gap-1"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          {agent.coordonneesProfessionnelles.email.split("@")[0]}
                        </a>
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge statut={agent.statut} />
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <Link
                          href={`/management/equipe/${agent.id}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                          Voir
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border-t border-[var(--border-default)] dark:border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <span>Afficher</span>
                <select
                  value={itemsPerPage}
                  onChange={(e) => {
                    setItemsPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="px-2 py-1 bg-white dark:bg-slate-700 border border-[var(--border-default)] dark:border-slate-600 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[var(--action-light)] dark:text-white"
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                </select>
                <span>par page</span>
                <span className="text-slate-400 dark:text-slate-500">|</span>
                <span>
                  {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filteredAgents.length)} sur {filteredAgents.length}
                </span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => setCurrentPage(1)}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <ChevronLeft className="w-4 h-4 -ml-2" />
                </button>
                <button
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                        currentPage === pageNum
                          ? "bg-[var(--action-light)] text-white"
                          : "text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                <button
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setCurrentPage(totalPages)}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                  <ChevronRight className="w-4 h-4 -ml-2" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Vue Cartes */}
        {viewMode === "cards" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {paginatedAgents.map((agent) => (
              <Link
                key={agent.id}
                href={`/management/equipe/${agent.id}`}
                className="bg-white dark:bg-slate-800 rounded-xl border border-[var(--border-default)] dark:border-slate-700 p-5 hover:shadow-lg hover:border-[var(--action-light)] transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-semibold text-lg shadow-md">
                      {agent.prenom[0]}{agent.nom[0]}
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-[var(--action-light)] transition-colors">
                        {agent.nom} {agent.prenom}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">{agent.matricule}</p>
                    </div>
                  </div>
                  <StatusBadge statut={agent.statut} />
                </div>

                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <Building2 className="w-4 h-4 text-slate-400" />
                    <span>{agent.entite} • {agent.ville}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <span className="truncate">{agent.coordonneesProfessionnelles.email}</span>
                  </div>
                  {agent.coordonneesProfessionnelles.gsm && (
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                      <Phone className="w-4 h-4 text-slate-400" />
                      <span>{agent.coordonneesProfessionnelles.gsm}</span>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t border-[var(--border-default)] dark:border-slate-700 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>{agent.informationsAdministratives.grade}</span>
                  <span className="flex items-center gap-1">
                    {agent.situationFamiliale} • {agent.nombreEnfants} enfant(s)
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Message si aucun résultat */}
        {filteredAgents.length === 0 && (
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-[var(--border-default)] dark:border-slate-700 p-12 text-center">
            <Users className="w-16 h-16 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Aucun membre trouvé</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-4">
              Aucun membre ne correspond aux critères de recherche actuels.
            </p>
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--action-light)] text-white rounded-lg text-sm font-medium hover:bg-[var(--action-hover)] transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Réinitialiser les filtres
            </button>
          </div>
        )}

        {/* Pagination pour vue cartes */}
        {viewMode === "cards" && filteredAgents.length > 0 && (
          <div className="mt-6 flex justify-center">
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-[var(--border-default)] dark:border-slate-700 px-4 py-3 flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-sm text-slate-600 dark:text-slate-300 px-4">
                Page {currentPage} sur {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
          </div>
        </main>
      </div>
    </div>
  );
}

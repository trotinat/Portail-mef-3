"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Navigation } from "@/components/layout/Navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import {
  ArrowLeft,
  User,
  Phone,
  Building2,
  CreditCard,
  Briefcase,
  ChevronDown,
  ChevronUp,
  Edit3,
  Save,
  X,
  Printer,
  Download,
  Mail,
  MapPin,
  Calendar,
  Users,
  GraduationCap,
  Clock,
  FileText,
  Home,
  Smartphone,
  Globe,
  Hash,
  Award,
  ChevronRight,
  Star,
  BookOpen,
  Wallet,
  Shield,
} from "lucide-react";
import { getAgentById } from "@/lib/mockAgents";
import { Agent } from "@/types/agent";
import { getCurrentUser } from "@/lib/auth";
import { useRoles } from "@/context/RoleContext";

// Types pour le menu de navigation
interface NavMenuItem {
  id: string;
  label: string;
  icon: React.ElementType;
  active?: boolean;
  expanded?: boolean;
  children?: NavMenuItem[];
}

// Composant de navigation interne de la page
function PageNavigation({ 
  activeSection, 
  onSectionClick 
}: { 
  activeSection: string;
  onSectionClick: (id: string) => void;
}) {
  const menuItems: NavMenuItem[] = [
    { id: "synthese", label: "Synthèse", icon: FileText },
    { 
      id: "donnees-individu", 
      label: "Données de l'individu", 
      icon: User,
      expanded: true,
      children: [
        { id: "identite", label: "Identité et Contact", icon: User, active: true },
        { id: "coordonnees-perso", label: "Coordonnées personnelles", icon: Home },
        { id: "coordonnees-pro", label: "Coordonnées professionnelles", icon: Phone },
        { id: "famille", label: "Conjoints et Enfants", icon: Users },
        { id: "bancaires", label: "Coordonnées Bancaires", icon: CreditCard },
      ]
    },
    { id: "donnees-admin", label: "Données Administratives", icon: Briefcase },
    { id: "emoluments", label: "Émoluments de salaire", icon: Wallet },
    { id: "formations", label: "Formations et Compétences", icon: GraduationCap },
    { id: "fiche-renseignements", label: "Fiche de Renseignements", icon: FileText },
  ];

  const relatedLinks = [
    { label: "Nouvelle Coord. Personnelle", href: "/rh/coordonnees/nouvelle" },
    { label: "Modification de Coord. Personnelle", href: "/rh/coordonnees/modification" },
    { label: "Modification des Coord. Professionnelle", href: "/rh/coordonnees-pro/modification" },
  ];

  const favoris = [
    { label: "Demande de congé", href: "/rh/conges/nouveau" },
    { label: "Attestation de travail", href: "/rh/documents/attestation" },
  ];

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-[var(--border-default)] dark:border-slate-700 shadow-sm overflow-hidden">
      {/* En-tête du menu */}
      <div className="px-4 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white">
        <h3 className="font-semibold flex items-center gap-2 text-sm">
          <BookOpen className="w-4 h-4" />
          Navigation sur la page
        </h3>
      </div>

      {/* Éléments du menu */}
      <div className="p-2">
        <nav className="space-y-0.5">
          {menuItems.map((item) => (
            <div key={item.id}>
              <button
                onClick={() => onSectionClick(item.id)}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${
                  activeSection === item.id
                    ? "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 font-medium"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50"
                }`}
              >
                <item.icon className="w-4 h-4 flex-shrink-0" />
                <span className="flex-1 text-left truncate">{item.label}</span>
                {item.children && (
                  <ChevronDown className={`w-3 h-3 transition-transform ${item.expanded ? "rotate-180" : ""}`} />
                )}
              </button>
              
              {/* Sous-items */}
              {item.children && item.expanded && (
                <div className="ml-3 mt-0.5 space-y-0.5 border-l-2 border-purple-200 dark:border-purple-800 pl-2">
                  {item.children.map((child) => (
                    <button
                      key={child.id}
                      onClick={() => onSectionClick(child.id)}
                      className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-xs transition-all ${
                        activeSection === child.id
                          ? "bg-purple-500 text-white font-medium shadow-sm"
                          : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50 hover:text-slate-700 dark:hover:text-slate-300"
                      }`}
                    >
                      <child.icon className="w-3 h-3 flex-shrink-0" />
                      <span className="truncate">{child.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Sujets apparentés */}
      <div className="border-t border-[var(--border-default)] dark:border-slate-700 p-2">
        <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 px-2">
          Sujets apparentés
        </h4>
        <ul className="space-y-0.5">
          {relatedLinks.map((link, index) => (
            <li key={index}>
              <Link
                href={link.href}
                className="flex items-center gap-1.5 px-2 py-1.5 text-xs text-[var(--action-light)] hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-md transition-colors"
              >
                <ChevronRight className="w-3 h-3 flex-shrink-0" />
                <span className="truncate">{link.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Favoris portail */}
      <div className="border-t border-[var(--border-default)] dark:border-slate-700 p-2">
        <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 px-2 flex items-center gap-1">
          <Star className="w-3 h-3 text-amber-500" />
          Favoris portail
        </h4>
        <ul className="space-y-0.5">
          {favoris.map((fav, index) => (
            <li key={index}>
              <Link
                href={fav.href}
                className="flex items-center gap-1.5 px-2 py-1.5 text-xs text-slate-600 dark:text-slate-400 hover:bg-amber-50 dark:hover:bg-amber-900/20 hover:text-amber-700 dark:hover:text-amber-400 rounded-md transition-colors"
              >
                <Star className="w-3 h-3 text-amber-400 flex-shrink-0" />
                <span className="truncate">{fav.label}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-1.5 px-2 py-1.5 text-xs text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-900/50 rounded italic">
          Aucun autre objet à afficher
        </p>
      </div>
    </div>
  );
}

// Composant de section repliable
interface CollapsibleSectionProps {
  id: string;
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
  color?: string;
}

function CollapsibleSection({ id, title, icon, children, defaultOpen = true, color = "blue" }: CollapsibleSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const colorClasses: Record<string, string> = {
    blue: "from-blue-500 to-blue-600",
    purple: "from-purple-500 to-purple-600",
    green: "from-green-500 to-green-600",
    amber: "from-amber-500 to-amber-600",
    indigo: "from-indigo-500 to-indigo-600",
  };

  return (
    <div id={id} className="bg-white dark:bg-slate-800 rounded-xl border border-[var(--border-default)] dark:border-slate-700 overflow-hidden shadow-sm scroll-mt-24">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-5 py-4 bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-900/70 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className={`p-2 bg-gradient-to-br ${colorClasses[color]} rounded-lg text-white shadow-sm`}>
            {icon}
          </div>
          <h3 className="font-semibold text-slate-900 dark:text-white">{title}</h3>
        </div>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-slate-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-slate-400" />
        )}
      </button>
      {isOpen && (
        <div className="p-5 border-t border-[var(--border-default)] dark:border-slate-700">
          {children}
        </div>
      )}
    </div>
  );
}

// Composant champ d'information
interface InfoFieldProps {
  label: string;
  value: string | number | undefined;
  icon?: React.ReactNode;
  isEditing?: boolean;
  onChange?: (value: string) => void;
  type?: "text" | "email" | "tel" | "number" | "date";
  className?: string;
}

function InfoField({ label, value, icon, isEditing, onChange, type = "text", className = "" }: InfoFieldProps) {
  return (
    <div className={`${className}`}>
      <label className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
        {icon && <span className="text-slate-400">{icon}</span>}
        {label}
      </label>
      {isEditing ? (
        <input
          type={type}
          value={value || ""}
          onChange={(e) => onChange?.(e.target.value)}
          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-[var(--border-default)] dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[var(--action-light)] focus:border-transparent"
        />
      ) : (
        <p className="text-slate-900 dark:text-white text-sm font-medium">
          {value || <span className="text-slate-400 italic">Non renseigné</span>}
        </p>
      )}
    </div>
  );
}

export default function AgentDetailPage() {
  const params = useParams();
  const user = getCurrentUser();
  const { selectedRoles } = useRoles();
  const [agent, setAgent] = useState<Agent | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedAgent, setEditedAgent] = useState<Agent | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("identite");

  useEffect(() => {
    const id = params.id as string;
    const foundAgent = getAgentById(id);
    if (foundAgent) {
      setAgent(foundAgent);
      setEditedAgent(foundAgent);
    }
    setIsLoading(false);
  }, [params.id]);

  const handleSave = () => {
    if (editedAgent) {
      setAgent(editedAgent);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditedAgent(agent);
    setIsEditing(false);
  };

  const handleSectionClick = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
        <Sidebar userRoles={selectedRoles} />
        <div className="flex-1 flex flex-col min-w-0">
          <div className="sticky top-0 z-50 bg-white">
            <Header user={user} />
            <Navigation userRoles={selectedRoles} />
          </div>
          <div className="flex items-center justify-center h-[60vh]">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-[var(--action-light)] border-t-transparent"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!agent) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
        <Sidebar userRoles={selectedRoles} />
        <div className="flex-1 flex flex-col min-w-0">
          <div className="sticky top-0 z-50 bg-white">
            <Header user={user} />
            <Navigation userRoles={selectedRoles} />
          </div>
          <div className="flex items-center justify-center h-[60vh]">
            <div className="text-center">
              <User className="w-16 h-16 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Agent non trouvé</h2>
              <p className="text-slate-500 dark:text-slate-400 mb-4">L&apos;agent demandé n&apos;existe pas.</p>
              <Link
                href="/rh/donnees-agent"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--action-light)] text-white rounded-lg text-sm font-medium hover:bg-[var(--action-hover)] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Retour à la liste
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Badge de statut
  const StatusBadge = ({ statut }: { statut: Agent["statut"] }) => {
    const colors: Record<string, string> = {
      Actif: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800",
      "En congé": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800",
      Suspendu: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800",
      Retraité: "bg-slate-100 text-slate-800 dark:bg-slate-700/30 dark:text-slate-400 border-slate-200 dark:border-slate-600",
      Détaché: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800",
    };
    return (
      <span className={`px-3 py-1.5 rounded-full text-sm font-medium border ${colors[statut]}`}>
        {statut}
      </span>
    );
  };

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
                <Link href="/rh/donnees-agent" className="hover:text-[var(--action-light)]">Données de l&apos;agent</Link>
                <ChevronRight className="w-4 h-4" />
                <span className="text-slate-900 dark:text-white font-medium">{agent.nom} {agent.prenom}</span>
              </nav>

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <Link
                    href="/rh/donnees-agent"
                    className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                  </Link>
                  <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      {agent.prenom[0]}{agent.nom[0]}
                    </div>
                    <div>
                      <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                        {agent.nomComplet}
                      </h1>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Matricule : <span className="font-mono font-medium">{agent.matricule}</span> • {agent.informationsAdministratives.grade}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <StatusBadge statut={agent.statut} />
                  <button className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-slate-700 border border-[var(--border-default)] dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors">
                    <Printer className="w-4 h-4" />
                    <span className="hidden sm:inline">Imprimer</span>
                  </button>
                  <button className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-slate-700 border border-[var(--border-default)] dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors">
                    <Download className="w-4 h-4" />
                    <span className="hidden sm:inline">Exporter</span>
                  </button>
                  {!isEditing ? (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex items-center gap-2 px-4 py-2 bg-[var(--action-light)] text-white rounded-lg text-sm font-medium hover:bg-[var(--action-hover)] transition-colors shadow-sm"
                    >
                      <Edit3 className="w-4 h-4" />
                      Modifier
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={handleCancel}
                        className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                      >
                        <X className="w-4 h-4" />
                        Annuler
                      </button>
                      <button
                        onClick={handleSave}
                        className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors shadow-sm"
                      >
                        <Save className="w-4 h-4" />
                        Enregistrer
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Zone de contenu avec navigation interne */}
          <div className="p-6">
            <div className="flex gap-6">
              {/* Contenu principal - sections */}
              <div className="flex-1 min-w-0 space-y-6">
                {/* Section 1 : identité */}
                <CollapsibleSection
                  id="identite"
                  title="Identité"
                  icon={<User className="w-5 h-5" />}
                  color="purple"
                  defaultOpen={true}
                >
                  <div className="flex flex-col lg:flex-row gap-6">
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      <InfoField
                        label="Nom complet"
                        value={agent.nomComplet}
                        icon={<User className="w-3.5 h-3.5" />}
                        isEditing={isEditing}
                        className="md:col-span-2"
                      />
                      <InfoField
                        label="Matricule"
                        value={agent.matricule}
                        icon={<Hash className="w-3.5 h-3.5" />}
                      />
                      <InfoField
                        label="Date de naissance"
                        value={agent.dateNaissance}
                        icon={<Calendar className="w-3.5 h-3.5" />}
                        isEditing={isEditing}
                      />
                      <InfoField
                        label="Lieu de naissance"
                        value={agent.lieuNaissance}
                        icon={<MapPin className="w-3.5 h-3.5" />}
                        isEditing={isEditing}
                      />
                      <InfoField
                        label="Situation familiale"
                        value={agent.situationFamiliale}
                        icon={<Users className="w-3.5 h-3.5" />}
                        isEditing={isEditing}
                      />
                      <InfoField
                        label="Nombre d'enfants"
                        value={String(agent.nombreEnfants).padStart(3, "0")}
                        icon={<Users className="w-3.5 h-3.5" />}
                        isEditing={isEditing}
                        type="number"
                      />
                    </div>
                    {/* Photo */}
                    <div className="lg:w-36 flex flex-col items-center">
                      <div className="w-28 h-36 bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/30 dark:to-purple-800/30 rounded-xl flex items-center justify-center border-2 border-purple-200 dark:border-purple-700 shadow-sm overflow-hidden">
                        {agent.photo ? (
                          <img src={agent.photo} alt={agent.nomComplet} className="w-full h-full object-cover" />
                        ) : (
                          <User className="w-10 h-10 text-purple-400 dark:text-purple-500" />
                        )}
                      </div>
                      {isEditing && (
                        <button className="mt-2 text-xs text-[var(--action-light)] hover:underline">
                          Modifier la photo
                        </button>
                      )}
                    </div>
                  </div>
                </CollapsibleSection>

                {/* Section 2 : coordonnées personnelles */}
                <CollapsibleSection
                  id="coordonnees-perso"
                  title="Coordonnées Personnelles"
                  icon={<Home className="w-5 h-5" />}
                  color="blue"
                  defaultOpen={true}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <InfoField
                      label="Domicile fixe"
                      value={agent.coordonneesPersonnelles.domicileFixe}
                      icon={<Home className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                    />
                    <InfoField
                      label="Adresse complète"
                      value={agent.coordonneesPersonnelles.adresseComplete}
                      icon={<MapPin className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                    />
                    <InfoField
                      label="Ville"
                      value={agent.coordonneesPersonnelles.ville}
                      icon={<Building2 className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                    />
                    <InfoField
                      label="Code postal"
                      value={agent.coordonneesPersonnelles.codePostal}
                      icon={<Hash className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                    />
                    <InfoField
                      label="Pays"
                      value={agent.coordonneesPersonnelles.pays}
                      icon={<Globe className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                    />
                  </div>
                </CollapsibleSection>

                {/* Section 3 : coordonnées professionnelles */}
                <CollapsibleSection
                  id="coordonnees-pro"
                  title="Coordonnées Professionnelles"
                  icon={<Phone className="w-5 h-5" />}
                  color="green"
                  defaultOpen={true}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    <InfoField
                      label="Téléphone"
                      value={agent.coordonneesProfessionnelles.telephone}
                      icon={<Phone className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                      type="tel"
                    />
                    <InfoField
                      label="GSM"
                      value={agent.coordonneesProfessionnelles.gsm}
                      icon={<Smartphone className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                      type="tel"
                    />
                    <InfoField
                      label="Fax"
                      value={agent.coordonneesProfessionnelles.fax}
                      icon={<FileText className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                      type="tel"
                    />
                    <InfoField
                      label="Email"
                      value={agent.coordonneesProfessionnelles.email}
                      icon={<Mail className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                      type="email"
                      className="md:col-span-2"
                    />
                    <InfoField
                      label="Adresse administrative"
                      value={agent.coordonneesProfessionnelles.adresseAdministrative}
                      icon={<Building2 className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                      className="lg:col-span-3"
                    />
                  </div>
                </CollapsibleSection>

                {/* Section 4 : coordonnées bancaires */}
                <CollapsibleSection
                  id="bancaires"
                  title="Coordonnées Bancaires"
                  icon={<CreditCard className="w-5 h-5" />}
                  color="amber"
                  defaultOpen={false}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                    <InfoField
                      label="RIB"
                      value={agent.coordonneesBancaires.rib}
                      icon={<Hash className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                      className="lg:col-span-2"
                    />
                    <InfoField
                      label="Banque"
                      value={agent.coordonneesBancaires.banque}
                      icon={<Building2 className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                    />
                    <InfoField
                      label="Agence"
                      value={agent.coordonneesBancaires.agence}
                      icon={<MapPin className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                    />
                    <InfoField
                      label="Titulaire du compte"
                      value={agent.coordonneesBancaires.titulaire}
                      icon={<User className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                      className="md:col-span-2"
                    />
                  </div>
                </CollapsibleSection>

                {/* Section 5 : informations administratives */}
                <CollapsibleSection
                  id="donnees-admin"
                  title="Informations Administratives"
                  icon={<Briefcase className="w-5 h-5" />}
                  color="indigo"
                  defaultOpen={false}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    <InfoField
                      label="Affectation actuelle"
                      value={agent.informationsAdministratives.affectationActuelle}
                      icon={<Building2 className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                      className="lg:col-span-2"
                    />
                    <InfoField
                      label="Direction"
                      value={agent.informationsAdministratives.direction}
                      icon={<Building2 className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                      className="lg:col-span-2"
                    />
                    <InfoField
                      label="Service"
                      value={agent.informationsAdministratives.service}
                      icon={<Users className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                    />
                    <InfoField
                      label="Grade"
                      value={agent.informationsAdministratives.grade}
                      icon={<Award className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                    />
                    <InfoField
                      label="Échelon"
                      value={agent.informationsAdministratives.echelon}
                      icon={<GraduationCap className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                    />
                    <InfoField
                      label="Indice brut"
                      value={agent.informationsAdministratives.indiceBrut}
                      icon={<Hash className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                      type="number"
                    />
                    <InfoField
                      label="Indice majoré"
                      value={agent.informationsAdministratives.indiceMajore}
                      icon={<Hash className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                      type="number"
                    />
                    <InfoField
                      label="Statut administratif"
                      value={agent.informationsAdministratives.statutAdministratif}
                      icon={<Shield className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                    />
                    <InfoField
                      label="Date de recrutement"
                      value={agent.informationsAdministratives.dateRecrutement}
                      icon={<Calendar className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                    />
                    <InfoField
                      label="Date de nomination"
                      value={agent.informationsAdministratives.dateNomination}
                      icon={<Calendar className="w-3.5 h-3.5" />}
                      isEditing={isEditing}
                    />
                    <InfoField
                      label="Ancienneté générale"
                      value={agent.informationsAdministratives.ancienneteGenerale}
                      icon={<Clock className="w-3.5 h-3.5" />}
                    />
                  </div>
                </CollapsibleSection>

                {/* Historique */}
                <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-[var(--border-default)] dark:border-slate-700 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-4">
                      <span>Créé le : {new Date(agent.createdAt).toLocaleDateString("fr-FR")}</span>
                      <span className="hidden sm:inline">•</span>
                      <span>Modifié le : {new Date(agent.updatedAt).toLocaleDateString("fr-FR")}</span>
                    </div>
                    <button className="text-[var(--action-light)] hover:underline flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      Voir l&apos;historique
                    </button>
                  </div>
                </div>
              </div>

              {/* Navigation fixe de la page - côté droit */}
              <div className="hidden xl:block w-64 flex-shrink-0">
                <div className="sticky top-24">
                  <PageNavigation 
                    activeSection={activeSection} 
                    onSectionClick={handleSectionClick} 
                  />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

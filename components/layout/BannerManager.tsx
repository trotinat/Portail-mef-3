"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import {
  X,
  Upload,
  Crop,
  Trash2,
  GripVertical,
  ChevronUp,
  ChevronDown,
  Check,
  ZoomIn,
  ZoomOut,
  Move,
  RotateCcw,
  Grid3X3,
  Eye,
} from "lucide-react";
import { useBanners, BannerImage, BANNER_ASPECT_RATIO } from "@/context/BannerContext";

interface BannerManagerProps {
  open: boolean;
  onClose: () => void;
}

interface CropState {
  x: number;
  y: number;
  scale: number;
}

export function BannerManager({ open, onClose }: BannerManagerProps) {
  const { banners, addBanner, removeBanner, updateBanner, reorderBanners } =
    useBanners();
  const [croppingId, setCroppingId] = useState<string | null>(null);
  const [cropState, setCropState] = useState<CropState>({ x: 50, y: 50, scale: 1 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [showGrid, setShowGrid] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cropAreaRef = useRef<HTMLDivElement>(null);
  const [draggedId, setDraggedId] = useState<string | null>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && banners.length < 5) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const src = e.target?.result as string;
        // Obtenir les dimensions naturelles de l'image
        const img = new Image();
        img.onload = () => {
          const newBanner: BannerImage = {
            id: `banner-${Date.now()}`,
            src,
            order: banners.length,
            naturalWidth: img.naturalWidth,
            naturalHeight: img.naturalHeight,
            crop: { x: 50, y: 50, scale: 1 },
          };
          addBanner(newBanner);
        };
        img.src = src;
      };
      reader.readAsDataURL(file);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleCropStart = (id: string) => {
    setCroppingId(id);
    const banner = banners.find((b) => b.id === id);
    if (banner?.crop) {
      setCropState({
        x: banner.crop.x,
        y: banner.crop.y,
        scale: banner.crop.scale,
      });
    } else {
      setCropState({ x: 50, y: 50, scale: 1 });
    }
  };

  const handleCropSave = (id: string) => {
    updateBanner(id, {
      crop: {
        x: cropState.x,
        y: cropState.y,
        scale: cropState.scale,
      },
    });
    setCroppingId(null);
  };

  const handleCropCancel = () => {
    setCroppingId(null);
  };

  const handleResetCrop = () => {
    setCropState({ x: 50, y: 50, scale: 1 });
  };

  // Gestionnaires de souris/touch pour le glissement
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging || !cropAreaRef.current) return;

      const rect = cropAreaRef.current.getBoundingClientRect();
      const deltaX = ((e.clientX - dragStart.x) / rect.width) * 100;
      const deltaY = ((e.clientY - dragStart.y) / rect.height) * 100;

      // Sensibilité basée sur le niveau de zoom
      const sensitivity = 2 / cropState.scale;

      setCropState((prev) => ({
        ...prev,
        x: Math.max(0, Math.min(100, prev.x - deltaX * sensitivity)),
        y: Math.max(0, Math.min(100, prev.y - deltaY * sensitivity)),
      }));

      setDragStart({ x: e.clientX, y: e.clientY });
    },
    [isDragging, dragStart, cropState.scale]
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  // Gestionnaires tactiles pour le glissement
  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    setIsDragging(true);
    setDragStart({ x: touch.clientX, y: touch.clientY });
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || !cropAreaRef.current) return;
    const touch = e.touches[0];
    const rect = cropAreaRef.current.getBoundingClientRect();
    const deltaX = ((touch.clientX - dragStart.x) / rect.width) * 100;
    const deltaY = ((touch.clientY - dragStart.y) / rect.height) * 100;
    const sensitivity = 2 / cropState.scale;

    setCropState((prev) => ({
      ...prev,
      x: Math.max(0, Math.min(100, prev.x - deltaX * sensitivity)),
      y: Math.max(0, Math.min(100, prev.y - deltaY * sensitivity)),
    }));

    setDragStart({ x: touch.clientX, y: touch.clientY });
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const handleMoveBanner = (id: string, direction: "up" | "down") => {
    const index = banners.findIndex((b) => b.id === id);
    if (direction === "up" && index > 0) {
      const newBanners = [...banners];
      [newBanners[index], newBanners[index - 1]] = [
        newBanners[index - 1],
        newBanners[index],
      ];
      reorderBanners(newBanners);
    } else if (direction === "down" && index < banners.length - 1) {
      const newBanners = [...banners];
      [newBanners[index], newBanners[index + 1]] = [
        newBanners[index + 1],
        newBanners[index],
      ];
      reorderBanners(newBanners);
    }
  };

  const handleDragStart = (id: string) => {
    setDraggedId(id);
  };

  const handleDragOverAndDrop = (
    targetId: string,
    e: React.DragEvent<HTMLDivElement>
  ) => {
    e.preventDefault();
    if (draggedId && draggedId !== targetId) {
      const draggedIndex = banners.findIndex((b) => b.id === draggedId);
      const targetIndex = banners.findIndex((b) => b.id === targetId);

      const newBanners = [...banners];
      const [draggedBanner] = newBanners.splice(draggedIndex, 1);
      newBanners.splice(targetIndex, 0, draggedBanner);

      reorderBanners(newBanners);
      setDraggedId(targetId);
    }
  };

  const croppingBanner = croppingId ? banners.find((b) => b.id === croppingId) : null;

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col">
        {/* En-tête */}
        <div className="bg-gradient-to-r from-[#1e3a5f] to-[#152a45] text-white px-6 py-4 flex items-center justify-between flex-shrink-0">
          <h2 className="text-xl font-bold flex items-center gap-2">
            {croppingId ? (
              <>
                <Crop className="w-5 h-5" />
                Recadrer l'image
              </>
            ) : (
              <>
                <Upload className="w-5 h-5" />
                Gérer les Bannières
              </>
            )}
          </h2>
          <button
            onClick={croppingId ? handleCropCancel : onClose}
            className="hover:bg-white/20 rounded-lg p-1.5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Éditeur de recadrage */}
          {croppingId && croppingBanner ? (
            <div className="p-6 space-y-6">
              {/* Zone de recadrage */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-600 dark:text-slate-400 flex items-center gap-2">
                    <Move className="w-4 h-4" />
                    Glissez l'image pour ajuster la position
                  </p>
                  <button
                    onClick={() => setShowGrid(!showGrid)}
                    className={`p-2 rounded-lg transition-colors ${
                      showGrid
                        ? "bg-[#1e3a5f]/10 text-[#1e3a5f] dark:bg-[#1e3a5f]/30 dark:text-amber-400"
                        : "text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700"
                    }`}
                    title="Afficher/masquer la grille"
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                </div>

                {/* Conteneur d'aperçu du recadrage - ratio exact de la bannière */}
                <div className="bg-slate-900 rounded-xl p-4">
                  <div
                    ref={cropAreaRef}
                    className="relative w-full h-[180px] overflow-hidden rounded-lg cursor-move select-none"
                    onMouseDown={handleMouseDown}
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                  >
                    {/* Image */}
                    <img
                      src={croppingBanner.src}
                      alt="Crop preview"
                      className="absolute object-cover transition-all duration-75"
                      style={{
                        width: `${cropState.scale * 100}%`,
                        height: `${cropState.scale * 100}%`,
                        left: `${cropState.x * (1 - cropState.scale)}%`,
                        top: `${cropState.y * (1 - cropState.scale)}%`,
                      }}
                      draggable={false}
                    />

                    {/* Grille de recadrage */}
                    {showGrid && (
                      <div className="absolute inset-0 pointer-events-none">
                        {/* Lignes verticales */}
                        <div className="absolute left-1/3 top-0 bottom-0 w-px bg-white/30" />
                        <div className="absolute left-2/3 top-0 bottom-0 w-px bg-white/30" />
                        {/* Lignes horizontales */}
                        <div className="absolute top-1/3 left-0 right-0 h-px bg-white/30" />
                        <div className="absolute top-2/3 left-0 right-0 h-px bg-white/30" />
                      </div>
                    )}

                    {/* Bordure de recadrage */}
                    <div className="absolute inset-0 border-2 border-white/50 rounded-lg pointer-events-none" />

                    {/* Repères d'angle */}
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white rounded-tl-lg pointer-events-none" />
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-white rounded-tr-lg pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-white rounded-bl-lg pointer-events-none" />
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white rounded-br-lg pointer-events-none" />

                    {/* Indicateur de glissement */}
                    {isDragging && (
                      <div className="absolute inset-0 bg-black/10 pointer-events-none" />
                    )}
                  </div>
                </div>

                {/* Contrôles de zoom */}
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-4 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                      <ZoomOut className="w-4 h-4" />
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="3"
                      step="0.05"
                      value={cropState.scale}
                      onChange={(e) =>
                        setCropState((prev) => ({
                          ...prev,
                          scale: parseFloat(e.target.value),
                        }))
                      }
                      className="flex-1 h-2 bg-slate-200 dark:bg-slate-600 rounded-lg appearance-none cursor-pointer accent-[#1e3a5f]"
                    />
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300 min-w-[50px] text-right">
                      {Math.round(cropState.scale * 100)}%
                    </span>
                  </div>

                  {/* Boutons de zoom rapide */}
                  <div className="flex items-center gap-2">
                    {[1, 1.25, 1.5, 2, 2.5].map((zoom) => (
                      <button
                        key={zoom}
                        onClick={() => setCropState((prev) => ({ ...prev, scale: zoom }))}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                          Math.abs(cropState.scale - zoom) < 0.05
                            ? "bg-[#1e3a5f] text-white"
                            : "bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-500"
                        }`}
                      >
                        {zoom * 100}%
                      </button>
                    ))}
                    <button
                      onClick={handleResetCrop}
                      className="ml-auto p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg transition-colors"
                      title="Réinitialiser"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Aperçu en direct */}
                <div className="space-y-2">
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    Aperçu final
                  </p>
                  <div
                    className="relative w-full h-[180px] overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-700"
                  >
                    <img
                      src={croppingBanner.src}
                      alt="Final preview"
                      className="absolute object-cover"
                      style={{
                        width: `${cropState.scale * 100}%`,
                        height: `${cropState.scale * 100}%`,
                        left: `${cropState.x * (1 - cropState.scale)}%`,
                        top: `${cropState.y * (1 - cropState.scale)}%`,
                      }}
                    />
                    {/* Superposition simulée */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#1e3a5f]/80 via-[#1e3a5f]/50 to-transparent" />
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white">
                      <p className="text-lg font-bold drop-shadow">Bonjour, Houssam</p>
                      <p className="text-xs text-white/80">Bienvenue sur le Portail MEF</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Boutons d'action */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={handleCropCancel}
                  className="flex-1 px-4 py-3 text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-xl font-medium transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={() => handleCropSave(croppingId)}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-[#1e3a5f] to-[#152a45] hover:from-[#152a45] hover:to-[#0f1a30] text-white rounded-xl font-medium transition-all flex items-center justify-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  Appliquer
                </button>
              </div>
            </div>
          ) : (
            /* Vue liste des bannières */
            <div className="p-6 space-y-6">
              {/* Zone d'ajout */}
              <div className="space-y-3">
                <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                  Ajouter une bannière ({banners.length}/5)
                </h3>
                <div
                  onClick={() => banners.length < 5 && fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
                    banners.length >= 5
                      ? "border-slate-200 dark:border-slate-700 opacity-50 cursor-not-allowed"
                      : "border-slate-300 dark:border-slate-600 cursor-pointer hover:border-[#1e3a5f] hover:bg-[#1e3a5f]/5 dark:hover:bg-[#1e3a5f]/20"
                  }`}
                >
                  <Upload className="w-10 h-10 text-slate-400 dark:text-slate-500 mx-auto mb-3" />
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 mb-1">
                    {banners.length >= 5 ? "Maximum de 5 images atteint" : "Cliquez pour ajouter une image"}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    PNG, JPG ou GIF • Ratio recommandé: {Math.round(BANNER_ASPECT_RATIO)}:1
                  </p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  disabled={banners.length >= 5}
                />
              </div>

              {/* Liste des bannières */}
              {banners.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                    Vos bannières
                  </h3>
                  <div className="space-y-2">
                    {banners
                      .sort((a, b) => a.order - b.order)
                      .map((banner, index) => (
                        <div
                          key={banner.id}
                          draggable
                          onDragStart={() => handleDragStart(banner.id)}
                          onDragOver={(e) => handleDragOverAndDrop(banner.id, e)}
                          onDrop={(e) => handleDragOverAndDrop(banner.id, e)}
                          className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-3 flex items-center gap-3 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-move group"
                        >
                          <GripVertical className="w-5 h-5 text-slate-400 flex-shrink-0 opacity-50 group-hover:opacity-100" />

                          {/* Aperçu de l'image avec le bon ratio */}
                          <div
                            className="relative bg-slate-200 dark:bg-slate-600 rounded-lg overflow-hidden flex-shrink-0"
                            style={{
                              width: "120px",
                              aspectRatio: `${BANNER_ASPECT_RATIO}`,
                            }}
                          >
                            <img
                              src={banner.src}
                              alt={`Banner ${index + 1}`}
                              className="absolute object-cover"
                              style={
                                banner.crop
                                  ? {
                                      width: `${banner.crop.scale * 100}%`,
                                      height: `${banner.crop.scale * 100}%`,
                                      left: `${banner.crop.x * (1 - banner.crop.scale)}%`,
                                      top: `${banner.crop.y * (1 - banner.crop.scale)}%`,
                                    }
                                  : { width: '100%', height: '100%', left: 0, top: 0 }
                              }
                            />
                            <span className="absolute top-1 left-1 bg-black/60 text-white text-[10px] font-bold rounded px-1.5 py-0.5">
                              {index + 1}
                            </span>
                          </div>

                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                              Bannière {index + 1}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {banner.crop
                                ? `Zoom: ${Math.round(banner.crop.scale * 100)}%`
                                : "Non recadrée"}
                            </p>
                          </div>

                          {/* Actions */}
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => handleCropStart(banner.id)}
                              className="p-2 text-[#1e3a5f] dark:text-amber-400 hover:bg-[#1e3a5f]/10 dark:hover:bg-amber-900/30 rounded-lg transition-colors"
                              title="Recadrer"
                            >
                              <Crop className="w-4 h-4" />
                            </button>
                            <div className="flex flex-col">
                              <button
                                onClick={() => handleMoveBanner(banner.id, "up")}
                                disabled={index === 0}
                                className="p-1 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600 rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                                title="Déplacer vers le haut"
                              >
                                <ChevronUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleMoveBanner(banner.id, "down")}
                                disabled={index === banners.length - 1}
                                className="p-1 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600 rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                                title="Déplacer vers le bas"
                              >
                                <ChevronDown className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <button
                              onClick={() => removeBanner(banner.id)}
                              className="p-2 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                              title="Supprimer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* Tips */}
              <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-4">
                <p className="text-sm font-medium text-[#1e3a5f] dark:text-amber-300 mb-2">
                  💡 Conseils pour de belles bannières
                </p>
                <ul className="text-xs text-slate-600 dark:text-amber-400/80 space-y-1">
                  <li>• Utilisez des images haute résolution (min. 1920x500 pixels)</li>
                  <li>• Le texte de bienvenue s'affiche à gauche, gardez l'espace libre</li>
                  <li>• Évitez les images trop chargées ou avec du texte important à droite</li>
                  <li>• Glissez-déposez pour réorganiser l'ordre des bannières</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

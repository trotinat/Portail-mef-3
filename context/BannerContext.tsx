"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface BannerCrop {
  x: number;      // Horizontal position offset (percentage)
  y: number;      // Vertical position offset (percentage)
  scale: number;  // Zoom level (1 = fit, higher = zoomed in)
}

export interface BannerImage {
  id: string;
  src: string;
  crop?: BannerCrop;
  order: number;
  naturalWidth?: number;
  naturalHeight?: number;
}

// Banner aspect ratio (width:height) - matches the carousel dimensions
export const BANNER_ASPECT_RATIO = 16 / 3.5; // Approximately 4.57:1 for wide banner

interface BannerContextType {
  banners: BannerImage[];
  addBanner: (image: BannerImage) => void;
  removeBanner: (id: string) => void;
  updateBanner: (id: string, image: Partial<BannerImage>) => void;
  reorderBanners: (banners: BannerImage[]) => void;
  saveBanners: () => void;
  loadBanners: () => void;
}

const BannerContext = createContext<BannerContextType | undefined>(undefined);

const STORAGE_KEY = "portal-banners";
const MAX_BANNERS = 5;

export function BannerProvider({ children }: { children: React.ReactNode }) {
  const [banners, setBanners] = useState<BannerImage[]>([
    { id: "1", src: "/image.png", order: 0 },
    { id: "2", src: "/banner2.png", order: 1 },
  ]);

  // Load banners from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setBanners(JSON.parse(saved));
      } catch (error) {
        console.error("Failed to load banners:", error);
      }
    }
  }, []);

  const addBanner = (image: BannerImage) => {
    if (banners.length < MAX_BANNERS) {
      const newBanners = [
        ...banners,
        { ...image, order: banners.length },
      ];
      setBanners(newBanners);
      saveBannersToStorage(newBanners);
    }
  };

  const removeBanner = (id: string) => {
    const newBanners = banners
      .filter((b) => b.id !== id)
      .map((b, index) => ({ ...b, order: index }));
    setBanners(newBanners);
    saveBannersToStorage(newBanners);
  };

  const updateBanner = (id: string, updates: Partial<BannerImage>) => {
    const newBanners = banners.map((b) =>
      b.id === id ? { ...b, ...updates } : b
    );
    setBanners(newBanners);
    saveBannersToStorage(newBanners);
  };

  const reorderBanners = (reorderedBanners: BannerImage[]) => {
    const newBanners = reorderedBanners.map((b, index) => ({
      ...b,
      order: index,
    }));
    setBanners(newBanners);
    saveBannersToStorage(newBanners);
  };

  const saveBannersToStorage = (bannersToSave: BannerImage[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bannersToSave));
  };

  const saveBanners = () => {
    saveBannersToStorage(banners);
  };

  const loadBanners = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setBanners(JSON.parse(saved));
      } catch (error) {
        console.error("Failed to load banners:", error);
      }
    }
  };

  return (
    <BannerContext.Provider
      value={{
        banners,
        addBanner,
        removeBanner,
        updateBanner,
        reorderBanners,
        saveBanners,
        loadBanners,
      }}
    >
      {children}
    </BannerContext.Provider>
  );
}

export function useBanners() {
  const context = useContext(BannerContext);
  if (!context) {
    throw new Error("useBanners must be used within BannerProvider");
  }
  return context;
}

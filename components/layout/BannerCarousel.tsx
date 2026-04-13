"use client";

import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useBanners, BANNER_ASPECT_RATIO } from "@/context/BannerContext";

export function BannerCarousel() {
  const { banners } = useBanners();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const sortedBanners = [...banners].sort((a, b) => a.order - b.order);

  // Lecture automatique du carrousel
  useEffect(() => {
    if (!isAutoPlay || sortedBanners.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % sortedBanners.length);
    }, 5000); // 5 secondes

    return () => clearInterval(interval);
  }, [isAutoPlay, sortedBanners.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % sortedBanners.length);
    setIsAutoPlay(false);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? sortedBanners.length - 1 : prev - 1
    );
    setIsAutoPlay(false);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlay(false);
  };

  if (sortedBanners.length === 0) {
    return null;
  }

  return (
    <div 
      className="relative w-full h-full rounded-2xl overflow-hidden group bg-slate-200 dark:bg-slate-700"
    >
      {/* Images */}
      <div className="relative w-full h-full overflow-hidden">
        {sortedBanners.map((banner, index) => (
          <div
            key={banner.id}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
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
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      {sortedBanners.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Indicators */}
      {sortedBanners.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
          {sortedBanners.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all ${
                index === currentIndex
                  ? "bg-white w-6 h-2 rounded-full"
                  : "bg-white/50 hover:bg-white/70 w-2 h-2 rounded-full"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Counter */}
      {sortedBanners.length > 1 && (
        <div className="absolute top-3 right-3 z-20 bg-black/40 text-white text-xs px-2 py-1 rounded-full">
          {currentIndex + 1} / {sortedBanners.length}
        </div>
      )}
    </div>
  );
}

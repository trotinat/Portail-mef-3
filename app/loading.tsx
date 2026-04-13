/*
----------------------------------------------------
Projet : Portail GISR – Refonte
Auteur : Equipe Front-End BC Skills Group
Dernière modification : 02/03/2026
Description : Composant de chargement global avec spinner institutionnel.
----------------------------------------------------
*/

export default function Loading() {
  return (
    <div className="min-h-screen loading-backdrop flex items-center justify-center">
      <div className="flex flex-col items-center gap-4 sm:gap-5">
        <div className="relative w-28 h-28 sm:w-32 sm:h-32">
          <div className="absolute -inset-4 rounded-full loading-halo" aria-hidden="true" />
          <div className="absolute inset-0 rounded-full bg-white/90 border border-slate-200 shadow-md" />
          <div className="absolute inset-1 rounded-full border border-slate-200/70 loading-spin" />
          <div className="absolute inset-3 rounded-full border border-amber-300/70 loading-spin-reverse" />
          <div className="absolute inset-6 rounded-full bg-white flex items-center justify-center shadow-inner">
            <img
              src="/icon.png"
              alt="Portail Ressources"
              className="h-10 sm:h-12 w-auto loading-breath"
            />
          </div>
        </div>
        <div className="text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-slate-500 font-semibold">
            Portail Ressources
          </p>
          <h1 className="mt-2 text-lg sm:text-xl font-semibold text-[#1e3a5f]">
            Chargement en cours
          </h1>
          {/* <p className="mt-1 text-sm text-slate-500">
            Preparation des services institutionnels
          </p> */}
        </div>
        <div className="w-48 sm:w-56 h-1.5 rounded-full bg-slate-200/60 overflow-hidden">
          <div className="h-full w-1/2 loading-shimmer" />
        </div>
      </div>
    </div>
  );
}

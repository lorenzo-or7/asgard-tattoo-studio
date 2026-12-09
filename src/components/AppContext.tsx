import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { ArtistId, StyleId, Work } from '../data/site';

export type PlannerPreset = { artist?: ArtistId | 'any'; style?: StyleId | 'unsure'; nonce: number };

type Ctx = {
  preset: PlannerPreset;
  planWith: (p: Omit<PlannerPreset, 'nonce'>) => void;
  lightbox: { list: Work[]; index: number } | null;
  openLightbox: (list: Work[], index: number) => void;
  closeLightbox: () => void;
  setLightboxIndex: (i: number) => void;
  artistPanel: ArtistId | null;
  openArtist: (id: ArtistId | null) => void;
};

const AppCtx = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [preset, setPreset] = useState<PlannerPreset>({ nonce: 0 });
  const [lightbox, setLightbox] = useState<Ctx['lightbox']>(null);
  const [artistPanel, setArtistPanel] = useState<ArtistId | null>(null);

  const planWith = useCallback((p: Omit<PlannerPreset, 'nonce'>) => {
    setPreset({ ...p, nonce: Date.now() });
    setLightbox(null);
    setArtistPanel(null);
    requestAnimationFrame(() => {
      const el = document.getElementById('planejar');
      el?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      window.setTimeout(() => el?.querySelector<HTMLElement>('[data-planner-start]')?.focus({ preventScroll: true }), 650);
    });
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      preset,
      planWith,
      lightbox,
      openLightbox: (list, index) => setLightbox({ list, index }),
      closeLightbox: () => setLightbox(null),
      setLightboxIndex: (i) => setLightbox((lb) => (lb ? { ...lb, index: i } : lb)),
      artistPanel,
      openArtist: setArtistPanel,
    }),
    [preset, planWith, lightbox, artistPanel]
  );

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export function useApp() {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error('useApp fora do AppProvider');
  return ctx;
}

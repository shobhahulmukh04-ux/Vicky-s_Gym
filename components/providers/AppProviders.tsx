'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react';
import Lenis from 'lenis';
import type { BRANCH_OPTIONS } from '@/lib/validations';
import { ConciergeProvider } from '@/components/providers/ConciergeProvider';

export type AccentTheme = 'volt' | 'cyan' | 'ember';
export type BranchOption = (typeof BRANCH_OPTIONS)[number];

interface AppContextValue {
  accent: AccentTheme;
  setAccent: (accent: AccentTheme) => void;
  isTrialModalOpen: boolean;
  preselectedBranch: BranchOption;
  openTrialModal: (branch?: BranchOption) => void;
  closeTrialModal: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const ACCENT_STORAGE_KEY = 'syro-fitness-accent';
const accentListeners = new Set<() => void>();

function subscribeAccent(cb: () => void) {
  accentListeners.add(cb);
  window.addEventListener('storage', cb);
  return () => {
    accentListeners.delete(cb);
    window.removeEventListener('storage', cb);
  };
}

function getAccentSnapshot(): AccentTheme {
  try {
    const saved = window.localStorage.getItem(ACCENT_STORAGE_KEY);
    if (saved === 'volt' || saved === 'cyan' || saved === 'ember') return saved;
  } catch {
    // ignore storage errors
  }
  return 'ember';
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used inside AppProviders');
  }
  return ctx;
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const accent = useSyncExternalStore<AccentTheme>(
    subscribeAccent,
    getAccentSnapshot,
    () => 'ember'
  );
  const [isTrialModalOpen, setIsTrialModalOpen] = useState(false);
  const [preselectedBranch, setPreselectedBranch] = useState<BranchOption>(
    'Mindspace (Malad West)'
  );

  // Sync DOM dataset attribute when accent changes
  useEffect(() => {
    document.documentElement.dataset.accent = accent;
  }, [accent]);

  const setAccent = useCallback((next: AccentTheme) => {
    document.documentElement.dataset.accent = next;
    try {
      window.localStorage.setItem(ACCENT_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in private browsing
    }
    accentListeners.forEach((listener) => listener());
  }, []);

  const openTrialModal = useCallback((branch?: BranchOption) => {
    if (branch) {
      setPreselectedBranch(branch);
    }
    setIsTrialModalOpen(true);
  }, []);

  const closeTrialModal = useCallback(() => {
    setIsTrialModalOpen(false);
  }, []);

  // Initialize Lenis smooth scrolling only when user has NOT requested reduced motion
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.22,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.92,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    }
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const value = useMemo(
    () => ({
      accent,
      setAccent,
      isTrialModalOpen,
      preselectedBranch,
      openTrialModal,
      closeTrialModal,
    }),
    [accent, setAccent, isTrialModalOpen, preselectedBranch, openTrialModal, closeTrialModal]
  );

  return (
    <AppContext.Provider value={value}>
      <ConciergeProvider>{children}</ConciergeProvider>
    </AppContext.Provider>
  );
}

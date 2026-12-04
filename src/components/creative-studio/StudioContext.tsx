'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { CountryCode } from '@/lib/creative-studio/data';
import type { ProjectType } from '@/lib/creative-studio/enquiry';

export interface EnquiryPrefill {
  service?: string;
  projectType?: ProjectType;
  /** Changes on every request so the form reacts even to a repeated choice. */
  nonce: number;
}

interface StudioContextValue {
  country: CountryCode;
  setCountry: (c: CountryCode) => void;
  prefill: EnquiryPrefill | null;
  requestQuote: (opts?: { service?: string; projectType?: ProjectType }) => void;
}

const StudioContext = createContext<StudioContextValue | null>(null);

const STORAGE_KEY = 'hp-creative-studio-country';

/**
 * Page-level state for /creative-studio: the selected market (India / UAE),
 * shared by the special-days sample and the enquiry form, and a "request a quote"
 * action that pre-fills the form and scrolls to it.
 */
export function StudioProvider({ children }: { children: ReactNode }) {
  const [country, setCountryState] = useState<CountryCode>('IN');
  const [prefill, setPrefill] = useState<EnquiryPrefill | null>(null);

  // Restore a previous choice, otherwise make a gentle guess from the time zone.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'IN' || saved === 'AE') {
        setCountryState(saved);
        return;
      }
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz === 'Asia/Dubai') setCountryState('AE');
    } catch {
      /* storage unavailable: keep default */
    }
  }, []);

  const setCountry = useCallback((c: CountryCode) => {
    setCountryState(c);
    try {
      window.localStorage.setItem(STORAGE_KEY, c);
    } catch {
      /* ignore */
    }
  }, []);

  const requestQuote = useCallback((opts?: { service?: string; projectType?: ProjectType }) => {
    setPrefill({ ...opts, nonce: Date.now() });
    const target = document.getElementById('get-a-quote');
    if (target) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
  }, []);

  const value = useMemo(
    () => ({ country, setCountry, prefill, requestQuote }),
    [country, setCountry, prefill, requestQuote]
  );

  return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>;
}

export function useStudio(): StudioContextValue {
  const ctx = useContext(StudioContext);
  if (!ctx) throw new Error('useStudio must be used inside <StudioProvider>');
  return ctx;
}

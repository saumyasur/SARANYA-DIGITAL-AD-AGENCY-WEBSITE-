import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { fetchBrandConfig } from '../lib/api';
import type { BrandConfig } from '../types';

interface BrandContextValue {
  brand: BrandConfig;
  refreshBrand: () => Promise<void>;
  setBrand: (config: BrandConfig) => void;
}

const BrandContext = createContext<BrandContextValue | undefined>(undefined);

export function BrandProvider({ children }: { children: React.ReactNode }) {
  const [brand, setBrandState] = useState<BrandConfig>({
    hasCustomLogo: false,
    logoUrl: null,
    updatedAt: '',
  });

  const applyFavicon = useCallback((url: string | null) => {
    const link = document.getElementById('app-favicon') as HTMLLinkElement | null;
    if (link) {
      link.type = 'image/png';
      link.href = url || '/assets/aistudio/image-gen-_9836c3c5.png';
    }
  }, []);

  const refreshBrand = useCallback(async () => {
    try {
      const cfg = await fetchBrandConfig();
      setBrandState(cfg);
      applyFavicon(cfg.hasCustomLogo ? cfg.logoUrl : null);
    } catch {
      // keep default geometric mark
    }
  }, [applyFavicon]);

  useEffect(() => {
    void refreshBrand();
  }, [refreshBrand]);

  const setBrand = useCallback(
    (config: BrandConfig) => {
      setBrandState(config);
      applyFavicon(config.hasCustomLogo ? config.logoUrl : null);
    },
    [applyFavicon]
  );

  return (
    <BrandContext.Provider value={{ brand, refreshBrand, setBrand }}>
      {children}
    </BrandContext.Provider>
  );
}

export function useBrand(): BrandContextValue {
  const ctx = useContext(BrandContext);
  if (!ctx) throw new Error('useBrand must be used within BrandProvider');
  return ctx;
}

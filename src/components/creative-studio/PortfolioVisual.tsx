'use client';

import { useState } from 'react';
import type { PortfolioItem } from '@/lib/creative-studio/data';
import { ARTWORK_VIEWBOX, ConceptArtwork } from './artwork/ConceptArtwork';

/**
 * Shows a real project image when one is configured, and falls back to the
 * demonstration artwork if the image is missing or fails to load.
 */
export function PortfolioVisual({ item }: { item: PortfolioItem }) {
  const [failed, setFailed] = useState(false);
  const { w, h } = ARTWORK_VIEWBOX[item.variant];

  if (item.image && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- static export; next/image optimisation is disabled in this project
      <img
        src={item.image}
        alt={item.alt}
        width={w}
        height={h}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="block h-auto w-full"
      />
    );
  }

  return (
    <div style={{ aspectRatio: `${w} / ${h}` }}>
      <ConceptArtwork variant={item.variant} label={item.alt} className="block h-full w-full" />
    </div>
  );
}

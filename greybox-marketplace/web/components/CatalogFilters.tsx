// Proprietary and confidential. Copyright (c) 2026 Greybox Studio.

'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { buildCatalogHref, CATALOG_CATEGORIES } from '@/lib/catalog-query';
import type { ListingCategory, MarketplaceCatalogFacet } from '@/lib/marketplace-types';

interface CatalogFiltersProps {
  initialQuery?: string;
  initialCategory?: ListingCategory;
  initialTag?: string;
  tagFacets: MarketplaceCatalogFacet[];
}

export function CatalogFilters({ initialQuery = '', initialCategory, initialTag, tagFacets }: CatalogFiltersProps) {
  const router = useRouter();
  const params = useSearchParams();
  const [query, setQuery] = useState(initialQuery);

  function push(updates: Record<string, string | undefined>): void {
    router.push(buildCatalogHref(params.toString(), updates));
  }

  return (
    <div className="gb-col" style={{ marginBottom: 24 }}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          push({ q: query || undefined });
        }}
      >
        <input
          type="search"
          placeholder="Search listings..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search listings"
          data-testid="catalog-search"
        />
      </form>
      <div className="gb-filters" role="group" aria-label="Filter by category">
        <button
          type="button"
          className={`gb-chip ${!initialCategory ? 'gb-chip-active' : ''}`}
          onClick={() => push({ category: undefined })}
        >
          All
        </button>
        {CATALOG_CATEGORIES.map((c) => (
          <button
            type="button"
            key={c.value}
            className={`gb-chip ${initialCategory === c.value ? 'gb-chip-active' : ''}`}
            onClick={() => push({ category: c.value })}
            data-testid={`category-chip-${c.value}`}
          >
            {c.label}
          </button>
        ))}
      </div>
      {tagFacets.length > 0 && (
        <div className="gb-filters" role="group" aria-label="Filter by tag">
          {tagFacets.slice(0, 10).map((tag) => (
            <button
              type="button"
              key={tag.value}
              className={`gb-chip ${initialTag === tag.value ? 'gb-chip-active' : ''}`}
              onClick={() => push({ tag: initialTag === tag.value ? undefined : tag.value })}
            >
              #{tag.value} <span style={{ opacity: 0.6, marginLeft: 4 }}>{tag.count}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

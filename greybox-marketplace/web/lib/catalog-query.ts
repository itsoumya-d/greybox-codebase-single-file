// Proprietary and confidential. Copyright (c) 2026 Greybox Studio.

import type { ListingCategory } from './marketplace-types';

export interface CatalogCategoryMeta {
  value: ListingCategory;
  label: string;
  shortLabel: string;
}

export const CATALOG_CATEGORIES: readonly CatalogCategoryMeta[] = [
  { value: 'template', label: 'Templates', shortLabel: 'Template' },
  { value: 'asset-pack', label: 'Asset packs', shortLabel: 'Asset pack' },
  { value: 'custom-skill', label: 'Skills', shortLabel: 'Skill' },
  { value: 'custom-art-bible', label: 'Art bibles', shortLabel: 'Art bible' },
  { value: 'pro-module', label: 'Pro modules', shortLabel: 'Pro module' },
  { value: 'consulting-hour', label: 'Consulting', shortLabel: 'Consulting' },
];

const SHORT_LABEL_BY_CATEGORY: Readonly<Record<ListingCategory, string>> = Object.fromEntries(
  CATALOG_CATEGORIES.map((c) => [c.value, c.shortLabel]),
) as Record<ListingCategory, string>;

export function formatCategoryLabel(category: ListingCategory): string {
  return SHORT_LABEL_BY_CATEGORY[category] ?? category;
}

export function buildCatalogHref(
  currentSearch: string,
  updates: Readonly<Record<string, string | undefined>>,
): string {
  const next = new URLSearchParams(currentSearch);
  for (const [key, rawValue] of Object.entries(updates)) {
    const normalized = rawValue?.trim();
    if (!normalized) {
      next.delete(key);
    } else {
      next.set(key, normalized);
    }
  }
  const qs = next.toString();
  return qs ? `/?${qs}` : '/';
}

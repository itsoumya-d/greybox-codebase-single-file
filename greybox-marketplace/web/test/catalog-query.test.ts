// Proprietary and confidential. Copyright (c) 2026 Greybox Studio.

import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

(globalThis as { React?: typeof React }).React = React;

import { Stepper } from '../components/Stepper';
import { buildCatalogHref, CATALOG_CATEGORIES, formatCategoryLabel } from '../lib/catalog-query';
import type { ListingCategory } from '../lib/marketplace-types';

test('CATALOG_CATEGORIES covers every category and maps short labels', () => {
  assert.equal(CATALOG_CATEGORIES.length, 6);
  assert.equal(formatCategoryLabel('asset-pack'), 'Asset pack');
  assert.equal(formatCategoryLabel('custom-art-bible'), 'Art bible');
  assert.equal(formatCategoryLabel('custom-skill'), 'Skill');
  assert.equal(formatCategoryLabel('pro-module'), 'Pro module');
  assert.equal(formatCategoryLabel('consulting-hour'), 'Consulting');
  assert.equal(formatCategoryLabel('template'), 'Template');
  assert.equal(formatCategoryLabel('unknown-kind' as ListingCategory), 'unknown-kind');
});

test('buildCatalogHref preserves params, trims whitespace, and strips cleared keys', () => {
  assert.equal(buildCatalogHref('category=template&tag=ai', { q: '  tactics  ' }), '/?category=template&tag=ai&q=tactics');
  assert.equal(buildCatalogHref('category=template&q=shader', { q: '   ' }), '/?category=template');
  assert.equal(buildCatalogHref('category=template', { category: undefined }), '/');
});

test('Stepper renders active step accessibility attributes and completed checkmarks in React', () => {
  const html = renderToStaticMarkup(
    React.createElement(Stepper, {
      steps: [{ label: 'Profile' }, { label: 'Payouts' }, { label: 'Publish' }],
      activeIndex: 1,
      doneIndices: [0],
    }),
  );
  assert.match(html, /data-testid="stepper"/);
  assert.match(html, /aria-current="step"/);
  assert.match(html, /gb-step-done/);
  assert.match(html, /gb-step-active/);
  assert.ok(html.includes('✓') && html.includes('Payouts') && html.includes('Publish'));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterProjects,
  getAdjacentProjects,
  isSafeExternalUrl,
  parseCaseStudySlugFromPath,
} from './portfolioFilters';

const sample = [
  { slug: 'pulse', categories: ['ai-systems', 'full-stack'] as ('ai-systems' | 'full-stack' | 'operations')[] },
  { slug: 'chainguard-ai', categories: ['ai-systems', 'operations'] as ('ai-systems' | 'full-stack' | 'operations')[] },
  { slug: 'transitops-fleet', categories: ['full-stack', 'operations'] as ('ai-systems' | 'full-stack' | 'operations')[] },
];

test('filters projects accurately by category', () => {
  assert.equal(filterProjects(sample, 'all').length, 3);
  assert.deepEqual(
    filterProjects(sample, 'ai-systems').map((p) => p.slug),
    ['pulse', 'chainguard-ai'],
  );
  assert.deepEqual(
    filterProjects(sample, 'operations').map((p) => p.slug),
    ['chainguard-ai', 'transitops-fleet'],
  );
});

test('cycles prev and next case studies cleanly across boundaries', () => {
  const first = getAdjacentProjects(sample, 'pulse');
  assert.equal(first.currentIndex, 0);
  assert.equal(first.prev?.slug, 'transitops-fleet');
  assert.equal(first.next?.slug, 'chainguard-ai');

  const missing = getAdjacentProjects(sample, 'unknown');
  assert.equal(missing.currentIndex, -1);
  assert.equal(missing.prev, null);
  assert.equal(missing.next, null);
});

test('validates safe external URLs and blocks javascript/data schemes', () => {
  assert.equal(isSafeExternalUrl('https://pulse-five-jet.vercel.app/'), true);
  assert.equal(isSafeExternalUrl('javascript:alert(1)'), false);
  assert.equal(isSafeExternalUrl('data:text/html,<script>'), false);
  assert.equal(isSafeExternalUrl(''), false);
});

test('parses deep-linked case study slugs from pathnames', () => {
  assert.equal(parseCaseStudySlugFromPath('/work/pulse'), 'pulse');
  assert.equal(parseCaseStudySlugFromPath('/work/chainguard-ai/'), 'chainguard-ai');
  assert.equal(parseCaseStudySlugFromPath('/'), null);
});

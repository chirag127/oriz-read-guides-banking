import { describe, expect, it } from 'vitest';
import { compilePostSource } from '@/lib/mdx';
import { countWords, getPosts, pageCount, paginate, relatedPosts } from '@/lib/posts';
import { glossaryKeys } from '@/lib/remark/plugins';
import { createSlugger, slugify } from '@/lib/remark/text';
import { allPaths, listingHref, resolveRoute } from '@/lib/routes';
import { CATEGORIES } from '@/lib/taxonomy';

describe('taxonomy', () => {
  it('has 8 categories and 51 subcategories with unique slugs', () => {
    expect(CATEGORIES).toHaveLength(8);
    const subs = CATEGORIES.flatMap((c) => c.subcategories.map((s) => `${c.slug}/${s.slug}`));
    expect(subs).toHaveLength(51);
    expect(new Set(subs).size).toBe(51);
  });
});

describe('posts', () => {
  const posts = getPosts();

  it('loads every committed post with valid frontmatter', () => {
    expect(posts.length).toBeGreaterThanOrEqual(5);
    for (const post of posts) {
      expect(post.frontmatter.hub).toBe('banking');
      expect(post.words).toBeGreaterThan(500);
    }
  });

  it('scores related posts without the post itself', () => {
    const first = posts[0];
    if (!first) throw new Error('no posts');
    const related = relatedPosts(first, posts);
    expect(related.length).toBeGreaterThan(0);
    expect(related.map((p) => p.frontmatter.slug)).not.toContain(first.frontmatter.slug);
  });

  it('compiles every post as MDX and finds headings and a glossary', async () => {
    for (const post of posts) {
      const file = await compilePostSource(post.body, post.file);
      expect(file.data.orizToc?.length ?? 0, post.file).toBeGreaterThan(3);
      expect(file.data.orizGlossary?.length ?? 0, post.file).toBeGreaterThan(3);
      if (post.body.includes('```mermaid')) expect(String(file), post.file).toContain('Mermaid');
    }
  });
});

describe('routes', () => {
  it('resolves posts, listings and rejects unknown paths', () => {
    const slug = getPosts()[0]?.frontmatter.slug ?? '';
    expect(resolveRoute([slug], 20)?.kind).toBe('post');
    expect(resolveRoute(['loans'], 20)?.kind).toBe('category');
    expect(resolveRoute(['loans', 'gold-loans'], 20)?.kind).toBe('subcategory');
    expect(resolveRoute(['loans', 'page', '2'], 20)).toBeNull();
    expect(resolveRoute(['nope'], 20)).toBeNull();
    expect(resolveRoute(['loans', 'nope'], 20)).toBeNull();
  });

  it('lists one path per post and listing', () => {
    const paths = allPaths(20);
    expect(paths.length).toBe(getPosts().length + 8 + 51);
  });

  it('builds page URLs', () => {
    expect(listingHref('/loans/', 1)).toBe('/loans/');
    expect(listingHref('/loans/', 3)).toBe('/loans/page/3/');
    expect(pageCount(0, 20)).toBe(1);
    expect(pageCount(41, 20)).toBe(3);
    expect(paginate([1, 2, 3], 2, 2)).toEqual({ items: [3], page: 2, pages: 2 });
  });
});

describe('text helpers', () => {
  it('slugs headings and numbers repeats', () => {
    expect(slugify('India vs the US (2026)')).toBe('india-vs-the-us-2026');
    expect(slugify('Café réglé')).toBe('cafe-regle');
    const slug = createSlugger();
    expect([slug('In short'), slug('In short')]).toEqual(['in-short', 'in-short-1']);
  });

  it('keeps heading IDs unique when numbered headings collide with generated suffixes', () => {
    const slug = createSlugger();
    expect(['Fees', 'Fees', 'Fees 1', 'Fees'].map(slug)).toEqual([
      'fees',
      'fees-1',
      'fees-1-1',
      'fees-2',
    ]);
    const numberedFirst = createSlugger();
    expect(['Fees 1', 'Fees', 'Fees', 'Fees'].map(numberedFirst)).toEqual([
      'fees-1',
      'fees',
      'fees-2',
      'fees-3',
    ]);
  });

  it('uses distinct heading IDs for the rendered table of contents', async () => {
    const file = await compilePostSource('## Fees\n\n## Fees\n\n## Fees 1\n\n## Fees\n', 'headings.mdx');
    expect(file.data.orizToc?.map((heading) => heading.id)).toEqual([
      'fees',
      'fees-1',
      'fees-1-1',
      'fees-2',
    ]);
    for (const heading of file.data.orizToc ?? []) {
      expect(String(file)).toContain(`id: "${heading.id}"`);
    }
  });

  it('splits glossary terms into match keys', () => {
    expect(glossaryKeys('AMB / QAB')).toEqual(['AMB', 'QAB']);
    expect(glossaryKeys('Utilisation (CUR)')).toEqual(['Utilisation', 'CUR']);
  });

  it('counts words outside code fences', () => {
    expect(countWords('one two\n```mermaid\nflow a b c\n```\nthree')).toBe(3);
  });
});

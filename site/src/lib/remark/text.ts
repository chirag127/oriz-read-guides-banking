import type { Nodes } from 'mdast';

/** Plain text of an mdast node and all its children. */
export function nodeText(node: Nodes): string {
  if ('value' in node && typeof node.value === 'string' && node.type !== 'code') return node.value;
  if ('children' in node) return (node.children as Nodes[]).map((child) => nodeText(child)).join('');
  return '';
}

/** Lowercase ASCII slug: "India vs the US (2026)" becomes "india-vs-the-us-2026". */
export function slugify(text: string): string {
  const slug = text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/[\s-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug === '' ? 'section' : slug;
}

/** Returns a slug function that keeps heading IDs unique, including naturally numbered headings. */
export function createSlugger(): (text: string) => string {
  const seen = new Set<string>();
  const next = new Map<string, number>();
  return (text) => {
    const base = slugify(text);
    let count = next.get(base) ?? 0;
    let slug = count === 0 ? base : `${base}-${count}`;
    while (seen.has(slug)) {
      count += 1;
      slug = `${base}-${count}`;
    }
    seen.add(slug);
    next.set(base, count + 1);
    return slug;
  };
}
